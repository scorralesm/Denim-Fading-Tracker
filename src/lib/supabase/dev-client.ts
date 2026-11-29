/**
 * Mock Supabase client for local dev mode (when .env is absent).
 * Persists tables in localStorage, seeds iconic raw denim brands + realistic demo data,
 * and dispatches table-change events so multiple hook instances stay synchronized.
 */

const STORAGE_PREFIX = "denim_dev_";
const SEED_FLAG_KEY = "denim_dev_seeded_v2";
export const DEV_DB_EVENT = "denim-dev-db-change";

const DEFAULT_BRANDS = [
  { id: "br-ih", nombre: "Iron Heart", pais_origen: "Japón", categoria: "denim", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-mom", nombre: "Momotaro Jeans", pais_origen: "Japón", categoria: "denim", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-sam", nombre: "Samurai Jeans", pais_origen: "Japón", categoria: "denim", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-pbj", nombre: "Pure Blue Japan", pais_origen: "Japón", categoria: "denim", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-oni", nombre: "ONI Denim", pais_origen: "Japón", categoria: "denim", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-sda", nombre: "Studio D'Artisan", pais_origen: "Japón", categoria: "denim", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-sc", nombre: "Sugar Cane", pais_origen: "Japón", categoria: "denim", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-fhn", nombre: "The Flat Head", pais_origen: "Japón", categoria: "denim", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-nf", nombre: "Naked & Famous", pais_origen: "Canadá", categoria: "denim", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-3s", nombre: "3sixteen", pais_origen: "EE.UU.", categoria: "denim", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-rg", nombre: "Rogue Territory", pais_origen: "EE.UU.", categoria: "denim", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-lvc", nombre: "Levi's Vintage Clothing", pais_origen: "EE.UU.", categoria: "denim", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-nud", nombre: "Nudie Jeans", pais_origen: "Suecia", categoria: "denim", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-apc", nombre: "A.P.C.", pais_origen: "Francia", categoria: "denim", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-tcb", nombre: "TCB Jeans", pais_origen: "Japón", categoria: "jacket", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-fil", nombre: "Filson", pais_origen: "EE.UU.", categoria: "jacket", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-sch", nombre: "Schott NYC", pais_origen: "EE.UU.", categoria: "jacket", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-ih-j", nombre: "Iron Heart", pais_origen: "Japón", categoria: "jacket", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-rgt-j", nombre: "Rogue Territory", pais_origen: "EE.UU.", categoria: "jacket", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-ues", nombre: "UES", pais_origen: "Japón", categoria: "denim_shirt", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-ih-s", nombre: "Iron Heart", pais_origen: "Japón", categoria: "denim_shirt", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-freenote", nombre: "Freenote Cloth", pais_origen: "EE.UU.", categoria: "denim_shirt", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-orslow", nombre: "orSlow", pais_origen: "Japón", categoria: "otro", activa: true, created_at: "2026-01-01T00:00:00Z" },
  { id: "br-ronaldgr", nombre: "Ronaldgr", pais_origen: "Sastre / Bespoke", categoria: "denim", activa: true, created_at: "2026-01-02T00:00:00Z" },
];

export const DEFAULT_MODELS = [
  "IH-634S 21oz Straight",
  "IH-666S 21oz Slim",
  "IH-777S 21oz Slim Tapered",
  "IH-888S 21oz High Rise",
  "XX-013 Slim Tapered",
  "XX-019 Relaxed Tapered",
  "Weird Guy",
  "Super Guy",
  "True Guy",
  "S710XX 19oz",
  "0105SP 15.7oz",
  "622ZR 20oz Secret Denim",
  "SD-101 15oz",
  "1947 501XX",
  "1955 501XX",
  "New Standard",
  "50's Jacket Type II 13.5oz",
  "Supply Jacket 15oz",
  "SCM",
];

const DEMO_GARMENTS = [
  {
    id: "dev-garment-001",
    user_id: "dev-user-001",
    tipo: "pantalon",
    subtipo_jacket: null,
    marca: "Iron Heart",
    marca_otra: null,
    modelo: "IH-634S 21oz Straight",
    color: "Índigo profundo",
    fecha_inicio: "2026-03-15",
    tipo_mezclilla: "RAW",
    gramaje_valor: 21,
    gramaje_unidad: "oz",
    selvedge: true,
    bragueta: "buttonfly",
    pre_lavado: false,
    talla_cintura: "W32",
    talla_largo: "L34",
    estado: "activo",
    foto_portada_url: null,
    archivado_en: null,
    created_at: "2026-03-15T12:00:00Z",
    updated_at: "2026-03-15T12:00:00Z",
  },
  {
    id: "dev-garment-002",
    user_id: "dev-user-001",
    tipo: "jacket",
    subtipo_jacket: "denim",
    marca: "TCB Jeans",
    marca_otra: null,
    modelo: "50's Jacket Type II 13.5oz",
    color: "Índigo Zimbabwe",
    fecha_inicio: "2026-06-02",
    tipo_mezclilla: "RAW",
    gramaje_valor: 13.5,
    gramaje_unidad: "oz",
    selvedge: true,
    bragueta: "buttonfly",
    pre_lavado: true,
    talla_cintura: null,
    talla_largo: null,
    estado: "en_pausa",
    foto_portada_url: null,
    archivado_en: null,
    created_at: "2026-06-02T10:00:00Z",
    updated_at: "2026-06-02T10:00:00Z",
  },
  {
    id: "dev-garment-jacket-ronaldgr",
    user_id: "dev-user-001",
    tipo: "jacket",
    subtipo_jacket: "canvas",
    marca: "Ronaldgr",
    marca_otra: null,
    modelo: "SCM",
    color: "Tabaco / Ocre encerado",
    fecha_inicio: "2026-11-17",
    tipo_mezclilla: "RAW",
    gramaje_valor: 10,
    gramaje_unidad: "oz",
    selvedge: false,
    bragueta: "buttonfly",
    pre_lavado: false,
    talla_cintura: null,
    talla_largo: null,
    estado: "activo",
    foto_portada_url: "/images/garments/jacket-frente.jpeg",
    archivado_en: null,
    created_at: "2026-11-17T10:00:00Z",
    updated_at: "2026-11-28T18:00:00Z",
  },
];

const DEMO_WEAR_EVENTS = [
  {
    id: "dev-wear-001",
    garment_id: "dev-garment-001",
    fecha: "2026-11-26",
    duracion_min: 630,
    actividades: [
      { actividad: "office", actividad_custom: "", h: 8, m: 30 },
      { actividad: "walk", actividad_custom: "", h: 2, m: 0 },
    ],
    almacenamiento_modo: "guindado",
    ventilador: true,
    ventilador_horas_dia: 120,
    fotos: [],
    created_at: "2026-11-26T20:00:00Z",
  },
  {
    id: "dev-wear-002",
    garment_id: "dev-garment-001",
    fecha: "2026-11-24",
    duracion_min: 540,
    actividades: [
      { actividad: "office", actividad_custom: "", h: 7, m: 0 },
      { actividad: "moto", actividad_custom: "", h: 2, m: 0 },
    ],
    almacenamiento_modo: "guindado",
    ventilador: false,
    ventilador_horas_dia: 0,
    fotos: [],
    created_at: "2026-11-24T19:30:00Z",
  },
  {
    id: "dev-wear-003",
    garment_id: "dev-garment-001",
    fecha: "2026-11-20",
    duracion_min: 480,
    actividades: [
      { actividad: "hike", actividad_custom: "", h: 5, m: 0 },
      { actividad: "conduciendo", actividad_custom: "", h: 3, m: 0 },
    ],
    almacenamiento_modo: "doblado",
    ventilador: true,
    ventilador_horas_dia: 180,
    fotos: [],
    created_at: "2026-11-20T18:00:00Z",
  },
  {
    id: "dev-wear-jacket-001",
    garment_id: "dev-garment-jacket-ronaldgr",
    fecha: "2026-11-23",
    duracion_min: 480,
    actividades: [
      { actividad: "office", actividad_custom: "", h: 6, m: 0 },
      { actividad: "walk", actividad_custom: "", h: 2, m: 0 },
    ],
    almacenamiento_modo: "guindado",
    ventilador: false,
    ventilador_horas_dia: 0,
    fotos: [],
    created_at: "2026-11-23T18:00:00Z",
  },
  {
    id: "dev-wear-jacket-002",
    garment_id: "dev-garment-jacket-ronaldgr",
    fecha: "2026-11-27",
    duracion_min: 420,
    actividades: [
      { actividad: "walk", actividad_custom: "", h: 4, m: 0 },
      { actividad: "moto", actividad_custom: "", h: 3, m: 0 },
    ],
    almacenamiento_modo: "guindado",
    ventilador: true,
    ventilador_horas_dia: 120,
    fotos: [],
    created_at: "2026-11-27T19:30:00Z",
  },
];

const DEMO_CARE_EVENTS = [
  {
    id: "dev-care-001",
    garment_id: "dev-garment-001",
    fecha: "2026-10-12",
    metodo: "soaking",
    centrifugado: false,
    vinagre: true,
    aditivo: "Samurai Thunder Soap",
    observaciones: "Primer remojo tibio 45 min en tina, secado a la sombra colgado de presillas. Whiskers empezando a marcar fuerte.",
    dias_acumulados: 95,
    fotos: [],
    created_at: "2026-10-12T15:00:00Z",
  },
  {
    id: "dev-care-002",
    garment_id: "dev-garment-001",
    fecha: "2026-11-15",
    metodo: "cepillado",
    centrifugado: false,
    vinagre: false,
    aditivo: null,
    observaciones: "Cepillado en seco con crin de caballo para retirar polvo de caminata en dobladillo selvedge.",
    dias_acumulados: 120,
    fotos: [],
    created_at: "2026-11-15T17:00:00Z",
  },
  {
    id: "dev-care-jacket-001",
    garment_id: "dev-garment-jacket-ronaldgr",
    fecha: "2026-11-18",
    metodo: "modificacion",
    centrifugado: false,
    vinagre: false,
    aditivo: null,
    tipo_intervencion: "Teñido / Overdye / Encerado artesanal",
    taller: "Hecho en casa (DIY)",
    costo: 0,
    observaciones: "Encerado artesanal DIY hecho en casa con mix de 50%/50% cera de abejas y parafina.",
    dias_acumulados: 1,
    fotos: [
      {
        id: "photo-jacket-front",
        url: "/images/garments/jacket-frente.jpeg",
        takenAt: "2026-11-18",
        caption: "Frente tras encerado artesanal",
      },
      {
        id: "photo-jacket-back",
        url: "/images/garments/jacket-atras.jpeg",
        takenAt: "2026-11-18",
        caption: "Espalda tras encerado artesanal",
      },
      {
        id: "photo-jacket-wax",
        url: "/images/garments/cera.jpeg",
        takenAt: "2026-11-18",
        caption: "Mix 50/50 cera de abejas y parafina",
      },
    ],
    created_at: "2026-11-18T16:00:00Z",
  },
];

const DEMO_MARKET_LISTINGS = [
  {
    id: "dev-mkt-001",
    seller_user_id: "dev-seller-tokyo",
    garment_id: null,
    tipo: "pantalon",
    marca: "Pure Blue Japan",
    modelo: "XX-019 18oz Double Indigo Relaxed Tapered",
    talla: "W33 L34",
    estado_prenda: "usado_poco",
    precio: 245,
    moneda: "USD",
    condicion: "Solo 18 posturas de oficina y 1 cold soak inicial. Textura slubby intacta con tono eléctrico empezando a asomar en bolsillos.",
    fotos: [],
    ubicacion: "San José, Costa Rica",
    envio: true,
    estado: "activo",
    created_at: "2026-11-25T14:20:00Z",
    updated_at: "2026-11-25T14:20:00Z",
  },
  {
    id: "dev-mkt-002",
    seller_user_id: "dev-seller-osaka",
    garment_id: null,
    tipo: "jacket",
    marca: "Rogue Territory",
    modelo: "Supply Jacket 15oz Proprietary Selvedge",
    talla: "L",
    estado_prenda: "usado",
    precio: 195,
    moneda: "USD",
    condicion: "Honeycombs en codos bien definidos, sin roturas ni desgastes estructurales. 2 lavados a mano.",
    fotos: [],
    ubicacion: "Heredia, Costa Rica",
    envio: true,
    estado: "activo",
    created_at: "2026-11-22T09:10:00Z",
    updated_at: "2026-11-22T09:10:00Z",
  },
  {
    id: "dev-mkt-003",
    seller_user_id: "dev-user-001",
    garment_id: null,
    tipo: "denim_shirt",
    marca: "UES",
    modelo: "501654 Heavy Indigo Tricotine Shirt 15.5oz",
    talla: "3 (M/L)",
    estado_prenda: "nuevo",
    precio: 210,
    moneda: "USD",
    condicion: "Nueva con etiquetas, me quedó ajustada de hombros. Botones de nuez de palma.",
    fotos: [],
    ubicacion: "Escazú, Costa Rica",
    envio: true,
    estado: "activo",
    created_at: "2026-11-18T16:45:00Z",
    updated_at: "2026-11-18T16:45:00Z",
  },
];

function tableKey(table: string) {
  return `${STORAGE_PREFIX}${table}`;
}

function ensureSeeded() {
  if (typeof window === "undefined") return;
  try {
    const brandsRaw = localStorage.getItem(tableKey("garment_brands"));
    const parsedBrands = brandsRaw ? JSON.parse(brandsRaw) : [];
    if (!Array.isArray(parsedBrands) || parsedBrands.length === 0) {
      localStorage.setItem(tableKey("garment_brands"), JSON.stringify(DEFAULT_BRANDS));
    } else {
      // Ensure Ronaldgr and any missing default brands exist at the end
      const existingNames = new Set(
        parsedBrands.map((b: any) => String(b?.nombre || "").toLowerCase())
      );
      const missing = DEFAULT_BRANDS.filter(
        (b) => !existingNames.has(b.nombre.toLowerCase())
      );
      if (missing.length > 0) {
        localStorage.setItem(
          tableKey("garment_brands"),
          JSON.stringify([...parsedBrands, ...missing])
        );
      }
    }

    const modelsRaw = localStorage.getItem(tableKey("garment_models"));
    const parsedModels = modelsRaw ? JSON.parse(modelsRaw) : [];
    if (!Array.isArray(parsedModels) || parsedModels.length === 0) {
      localStorage.setItem(tableKey("garment_models"), JSON.stringify(DEFAULT_MODELS));
    } else if (!parsedModels.some((m: string) => String(m).toLowerCase() === "scm")) {
      localStorage.setItem(
        tableKey("garment_models"),
        JSON.stringify([...parsedModels, "SCM"])
      );
    }

    if (!localStorage.getItem(SEED_FLAG_KEY)) {
      const existingGarments = JSON.parse(localStorage.getItem(tableKey("garments")) || "[]");
      const cleanGarments = Array.isArray(existingGarments) ? existingGarments.filter(Boolean) : [];
      if (cleanGarments.length === 0) {
        localStorage.setItem(tableKey("garments"), JSON.stringify(DEMO_GARMENTS));
        localStorage.setItem(tableKey("wear_events"), JSON.stringify(DEMO_WEAR_EVENTS));
        localStorage.setItem(tableKey("care_events"), JSON.stringify(DEMO_CARE_EVENTS));
      } else {
        localStorage.setItem(tableKey("garments"), JSON.stringify(cleanGarments));
      }

      const existingListings = JSON.parse(localStorage.getItem(tableKey("market_listings")) || "[]");
      const cleanListings = Array.isArray(existingListings) ? existingListings.filter(Boolean) : [];
      if (cleanListings.length === 0) {
        localStorage.setItem(tableKey("market_listings"), JSON.stringify(DEMO_MARKET_LISTINGS));
      } else {
        localStorage.setItem(tableKey("market_listings"), JSON.stringify(cleanListings));
      }

      localStorage.setItem(SEED_FLAG_KEY, "1");
    } else {
      // Ensure Ronaldgr SCM jacket and its initial wear/care events exist in pre-seeded localStorage
      const storedGarments = JSON.parse(localStorage.getItem(tableKey("garments")) || "[]");
      if (Array.isArray(storedGarments) && storedGarments.length > 0 && !storedGarments.some((g: any) => g?.id === "dev-garment-jacket-ronaldgr")) {
        const jacket = DEMO_GARMENTS.find((g) => g.id === "dev-garment-jacket-ronaldgr");
        if (jacket) {
          storedGarments.push(jacket);
          localStorage.setItem(tableKey("garments"), JSON.stringify(storedGarments));

          const storedWears = JSON.parse(localStorage.getItem(tableKey("wear_events")) || "[]");
          const jacketWears = DEMO_WEAR_EVENTS.filter((w) => w.garment_id === "dev-garment-jacket-ronaldgr");
          if (Array.isArray(storedWears) && jacketWears.length > 0) {
            localStorage.setItem(tableKey("wear_events"), JSON.stringify([...storedWears, ...jacketWears]));
          }

          const storedCares = JSON.parse(localStorage.getItem(tableKey("care_events")) || "[]");
          const jacketCares = DEMO_CARE_EVENTS.filter((c) => c.garment_id === "dev-garment-jacket-ronaldgr");
          if (Array.isArray(storedCares) && jacketCares.length > 0) {
            localStorage.setItem(tableKey("care_events"), JSON.stringify([...storedCares, ...jacketCares]));
          }
        }
      }
    }
  } catch {
    // ignore storage errors
  }
}

function readTable<T>(table: string): T[] {
  if (typeof window === "undefined") return [];
  ensureSeeded();
  try {
    const raw = localStorage.getItem(tableKey(table));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed.filter(Boolean) as T[]) : [];
  } catch {
    return [];
  }
}

function writeTable<T>(table: string, data: T[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(tableKey(table), JSON.stringify(data.filter(Boolean)));
    window.dispatchEvent(new CustomEvent(DEV_DB_EVENT, { detail: { table } }));
  } catch {
    // ignore quota errors in dev
  }
}

function genId() {
  return `dev_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

type OpType = "select" | "insert" | "update" | "delete";
type FilterPredicate = (row: Record<string, unknown>) => boolean;

function createMockQuery<T extends Record<string, any>>(table: string) {
  let op: OpType = "select";
  let insertPayload: any[] = [];
  let updatePayload: Record<string, unknown> = {};
  const filters: FilterPredicate[] = [];
  let orderSpec: { column: string; ascending: boolean } | null = null;
  let executed: { data: any; error: any } | null = null;

  function applyFiltersAndOrder(rows: any[]) {
    let res = rows.filter((r) => r && filters.every((fn) => fn(r)));
    if (orderSpec) {
      const { column, ascending } = orderSpec;
      res = [...res].sort((a, b) => {
        const av = a?.[column] ?? "";
        const bv = b?.[column] ?? "";
        if (av < bv) return ascending ? -1 : 1;
        if (av > bv) return ascending ? 1 : -1;
        return 0;
      });
    }
    return res;
  }

  function execute(): { data: any; error: any } {
    if (executed) return executed;
    const now = new Date().toISOString();
    const current = readTable<any>(table);

    if (op === "select") {
      executed = { data: applyFiltersAndOrder(current), error: null };
      return executed;
    }

    if (op === "insert") {
      const created = insertPayload.map((item) => ({
        created_at: now,
        updated_at: now,
        ...item,
        id: item.id || genId(),
      }));
      const nextRows =
        table === "garment_brands"
          ? [...current, ...created]
          : [...created, ...current];
      writeTable(table, nextRows);
      executed = { data: created, error: null };
      return executed;
    }

    if (op === "update") {
      const updatedRows: any[] = [];
      const next = current.map((row) => {
        if (row && filters.every((fn) => fn(row))) {
          const merged = { ...row, ...updatePayload, updated_at: now };
          updatedRows.push(merged);
          return merged;
        }
        return row;
      });
      writeTable(table, next);
      executed = { data: updatedRows, error: null };
      return executed;
    }

    if (op === "delete") {
      const removed: any[] = [];
      const kept = current.filter((row) => {
        if (row && filters.every((fn) => fn(row))) {
          removed.push(row);
          return false;
        }
        return true;
      });
      writeTable(table, kept);
      executed = { data: removed, error: null };
      return executed;
    }

    executed = { data: [], error: null };
    return executed;
  }

  const builder: any = {
    select(_columns?: string) {
      return builder;
    },
    eq(column: string, value: unknown) {
      filters.push((r) => r[column] === value);
      return builder;
    },
    neq(column: string, value: unknown) {
      filters.push((r) => r[column] !== value);
      return builder;
    },
    in(column: string, values: unknown[]) {
      filters.push((r) => values.includes(r[column]));
      return builder;
    },
    order(column: string, opts?: { ascending?: boolean }) {
      orderSpec = { column, ascending: opts?.ascending ?? true };
      return builder;
    },
    insert(rowOrRows: T | T[]) {
      op = "insert";
      insertPayload = Array.isArray(rowOrRows) ? rowOrRows : [rowOrRows];
      return builder;
    },
    update(patch: Partial<T>) {
      op = "update";
      updatePayload = patch as Record<string, unknown>;
      return builder;
    },
    delete() {
      op = "delete";
      return builder;
    },
    async single() {
      const res = execute();
      const first = Array.isArray(res.data) ? res.data[0] ?? null : res.data ?? null;
      return { data: first, error: res.error };
    },
    then(
      onfulfilled?: ((value: { data: any; error: any }) => any) | null,
      onrejected?: ((reason: any) => any) | null
    ) {
      return Promise.resolve(execute()).then(onfulfilled, onrejected);
    },
  };

  return builder;
}

export function createDevClient() {
  return {
    from: <T extends Record<string, any> = any>(table: string) => createMockQuery<T>(table),
    auth: {
      getSession: async () => ({ data: { session: null }, error: null }),
      getUser: async () => ({ data: { user: null }, error: null }),
      signInWithPassword: async () => ({ data: { user: null, session: null }, error: null }),
      signUp: async () => ({ data: { user: null, session: null }, error: null }),
      signOut: async () => ({ error: null }),
      onAuthStateChange: (_cb?: (event: string, session: any) => void) => ({
        data: { subscription: { unsubscribe: () => {} } },
      }),
    },
  };
}
