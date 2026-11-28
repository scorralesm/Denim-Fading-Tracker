-- Denim Fading Tracker — Migración inicial (schema v1)
-- QCI Labs
-- Seguridad: RLS estricto en todas las tablas por user_id

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles (extiende auth.users)
create table public.profiles (
  id uuid references auth.users not null primary key,
  email text,
  nombre text,
  plan text check (plan in ('free', 'pro')) default 'free',
  pro_activated_at timestamptz,
  store_receipt_token text,
  mfa_enabled boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using ( auth.uid() = id );

create policy "Users can update own profile"
  on public.profiles for update
  using ( auth.uid() = id );

-- Catálogo de marcas cotizadas
create table public.garment_brands (
  id uuid default uuid_generate_v4() primary key,
  nombre text not null,
  pais_origen text,
  categoria text check (categoria in ('denim', 'jacket', 'denim_shirt', 'otro')) not null,
  activa boolean default true,
  created_at timestamptz default now()
);

alter table public.garment_brands enable row level security;

create policy "Anyone can view active brands"
  on public.garment_brands for select
  using ( activa = true );

-- Prendas
create table public.garments (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null,
  tipo text check (tipo in ('pantalon', 'jacket', 'denim_shirt', 'otro')) not null,
  subtipo_jacket text check (subtipo_jacket in ('denim', 'cuero', 'canvas', 'otro')),
  marca text,
  marca_otra text,
  modelo text,
  color text,
  fecha_inicio date not null,
  tipo_mezclilla text check (tipo_mezclilla in ('RAW', 'No RAW')),
  gramaje_valor numeric,
  gramaje_unidad text check (gramaje_unidad in ('g', 'oz')) default 'g',
  selvedge boolean default false,
  bragueta text check (bragueta in ('buttonfly', 'zipper')),
  pre_lavado boolean default false,
  talla_cintura text,
  talla_largo text,
  estado text check (estado in ('activo', 'en_pausa', 'archivado')) default 'activo',
  foto_portada_url text,
  archivado_en timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.garments enable row level security;

create policy "Users can manage own garments"
  on public.garments for all
  using ( auth.uid() = user_id )
  with check ( auth.uid() = user_id );

create policy "Users can view own active garments"
  on public.garments for select
  using ( auth.uid() = user_id );

-- Eventos de uso (posturas)
create table public.wear_events (
  id uuid default uuid_generate_v4() primary key,
  garment_id uuid references public.garments(id) on delete cascade not null,
  fecha date not null,
  duracion_min integer not null check (duracion_min > 0),
  actividades jsonb default '[]'::jsonb,
  almacenamiento_modo text check (almacenamiento_modo in ('guindado', 'doblado', 'enrollado')),
  ventilador boolean default false,
  ventilador_horas_dia integer default 0,
  fotos jsonb default '[]'::jsonb,
  created_at timestamptz default now()
);

alter table public.wear_events enable row level security;

create policy "Users can manage wear events of own garments"
  on public.wear_events for all
  using (
    exists (
      select 1 from public.garments g
      where g.id = wear_events.garment_id
        and g.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.garments g
      where g.id = wear_events.garment_id
        and g.user_id = auth.uid()
    )
  );

-- Eventos de cuidado, lavado, reparaciones y modificaciones
create table public.care_events (
  id uuid default uuid_generate_v4() primary key,
  garment_id uuid references public.garments(id) on delete cascade not null,
  fecha date not null,
  metodo text check (metodo in ('lavadora', 'tina', 'soaking', 'trapo_humedo', 'trapo_seco', 'cepillado', 'reparacion', 'modificacion')) not null,
  centrifugado boolean default true,
  vinagre boolean default false,
  aditivo text,
  tipo_intervencion text,
  taller text,
  costo numeric,
  observaciones text,
  dias_acumulados integer default 0,
  fotos jsonb default '[]'::jsonb,
  created_at timestamptz default now()
);

alter table public.care_events enable row level security;

create policy "Users can manage care events of own garments"
  on public.care_events for all
  using (
    exists (
      select 1 from public.garments g
      where g.id = care_events.garment_id
        and g.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.garments g
      where g.id = care_events.garment_id
        and g.user_id = auth.uid()
    )
  );

-- Lapsos de almacenamiento (Event Sourcing)
create table public.storage_lapses (
  id uuid default uuid_generate_v4() primary key,
  garment_id uuid references public.garments(id) on delete cascade not null,
  modo text check (modo in ('guindado', 'doblado', 'enrollado')) not null,
  fecha_desde date not null,
  fecha_hasta date,
  dias integer default 0,
  ventilador_min_dia integer default 0,
  created_at timestamptz default now()
);

alter table public.storage_lapses enable row level security;

create policy "Users can manage storage lapses of own garments"
  on public.storage_lapses for all
  using (
    exists (
      select 1 from public.garments g
      where g.id = storage_lapses.garment_id
        and g.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.garments g
      where g.id = storage_lapses.garment_id
        and g.user_id = auth.uid()
    )
  );

-- Market / Comunidad de prendas
create table public.market_listings (
  id uuid default uuid_generate_v4() primary key,
  seller_user_id uuid references auth.users not null,
  garment_id uuid references public.garments(id),
  tipo text check (tipo in ('pantalon', 'jacket', 'denim_shirt', 'botas', 'otro')) not null,
  marca text,
  modelo text,
  talla text,
  estado_prenda text check (estado_prenda in ('nuevo', 'usado_poco', 'usado', 'muy_usado', 'restaurado')) default 'usado',
  precio numeric,
  moneda text default 'USD',
  condicion text,
  fotos jsonb default '[]'::jsonb,
  ubicacion text,
  envio boolean default true,
  estado text check (estado in ('activo', 'vendido', 'archivado', 'pausado')) default 'activo',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.market_listings enable row level security;

create policy "Anyone can view active market listings"
  on public.market_listings for select
  using ( estado = 'activo' );

create policy "Sellers can manage own listings"
  on public.market_listings for all
  using ( auth.uid() = seller_user_id )
  with check ( auth.uid() = seller_user_id );

create policy "Sellers can archive own listings"
  on public.market_listings for update
  using ( auth.uid() = seller_user_id );

-- Interacciones del market
create table public.market_interactions (
  id uuid default uuid_generate_v4() primary key,
  listing_id uuid references public.market_listings(id) on delete cascade not null,
  user_id uuid references auth.users not null,
  tipo text check (tipo in ('like', 'comment', 'follow')) not null,
  contenido text,
  created_at timestamptz default now(),
  unique (listing_id, user_id, tipo)
);

alter table public.market_interactions enable row level security;

create policy "Anyone can view interactions"
  on public.market_interactions for select
  using ( true );

create policy "Users can manage own interactions"
  on public.market_interactions for all
  using ( auth.uid() = user_id )
  with check ( auth.uid() = user_id );

-- Seguir usuarios
create table public.user_follows (
  follower_id uuid references auth.users not null,
  following_id uuid references auth.users not null,
  created_at timestamptz default now(),
  primary key (follower_id, following_id)
);

alter table public.user_follows enable row level security;

create policy "Anyone can view follows"
  on public.user_follows for select
  using ( true );

create policy "Users can manage own follows"
  on public.user_follows for all
  using ( auth.uid() = follower_id )
  with check ( auth.uid() = follower_id );

-- Auditoría de acciones críticas
create table public.audit_log (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users,
  accion text not null,
  entidad text,
  entidad_id uuid,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

alter table public.audit_log enable row level security;

create policy "Users can view own audit log"
  on public.audit_log for select
  using ( auth.uid() = user_id );

-- Índices para consultas frecuentes
create index idx_garments_user_id on public.garments(user_id);
create index idx_garments_estado on public.garments(estado);
create index idx_wear_events_garment_id on public.wear_events(garment_id);
create index idx_care_events_garment_id on public.care_events(garment_id);
create index idx_market_listings_estado on public.market_listings(estado);
create index idx_market_listings_seller on public.market_listings(seller_user_id);
create index idx_market_interactions_listing on public.market_interactions(listing_id);
