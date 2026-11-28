# Denim Fading Tracker — Sistema Online de Seguimiento de Prendas

> División tecnológica **QCI Labs** (Sello de Calidad `public/images/q-logo.png` y logo corporativo `public/images/qci-logo.jpeg`). App en línea con Supabase + Auth, Vercel, Capacitor (iOS/Android). Seguridad y autenticación top.

## Estructura del proyecto

```
prototipo2/
├── supabase/migrations/   # Migraciones SQL (RLS, tablas, índices)
├── src/
│   ├── app/              # Next.js App Router (rutas, layouts, páginas)
│   ├── components/       # Componentes React (ui, garments, market, auth, shared)
│   ├── lib/              # Utilidades, Supabase client/server, validaciones Zod
│   ├── hooks/            # Hooks personalizados
│   ├── stores/           # Estado global (Zustand)
│   ├── styles/           # CSS globals (Tailwind)
│   └── types/            # Tipos TypeScript (Supabase generados)
├── android/              # Capacitor Android
├── ios/                  # Capacitor iOS
├── public/               # Assets estáticos
├── package.json          # Dependencias y scripts
├── tsconfig.json         # TypeScript estricto
├── next.config.js        # Configuración Next.js (headers de seguridad)
├── tailwind.config.js    # Tailwind CSS
├── components.json       # shadcn/ui
└── .env.example          # Variables de entorno (crear .env desde este archivo)
```

## Stack

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, shadcn/ui
- **Backend/Auth/DB:** Supabase (PostgreSQL, Auth con MFA, Storage privado, RLS estricto)
- **Despliegue web:** Vercel
- **Móvil:** Capacitor (iOS + Android WebView)
- **Pagos:** Google Play Billing (Android) / StoreKit (iOS) — sincronizados a Supabase

## Primeros pasos

1. Copiar `.env.example` a `.env` y completar las claves de Supabase.
2. `npm install`
3. `npm run dev` — servidor de desarrollo en `http://localhost:3000`
4. `npm run type-check` — verificar tipos TypeScript
5. `npm run lint` — lint del proyecto

## Seguridad

- Todas las tablas tienen RLS (Row Level Security) por `user_id`.
- Fotos en bucket privado con signed URLs de expiración corta.
- Cookies de sesión: Secure, HttpOnly, SameSite=Strict.
- MFA recomendada para usuarios con más de 1 prenda o acceso al market.
- CSP sin `unsafe-inline`; rate limiting en endpoints críticos.

## Notas

- El prototipo1 (offline, IndexedDB) permanece congelado en `prototipo1/` como referencia. No se toca.
- Decisión pendiente: ¿tracking de boots/patina integrado en esta app o app aparte para monetizar separado?
