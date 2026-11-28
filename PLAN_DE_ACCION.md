# Plan de Acción — Denim Fading Tracker (Sistema Online de Seguimiento de Prendas)

> Proyecto: `C:/Users/final/AA_PROYECTOS IA/Denim fade Traking/prototipo2/`
> División / Sociedad: **QCI Labs** (Costa Rica, Ley N° 3284) — Sello de calidad `public/images/q-logo.png` y logo corporativo `public/images/qci-logo.jpeg`.
> Estado: UI rediseñada (Selvedge Indigo & Copper), app Next.js validada (`tsc --noEmit` + `next build`) y versión autónoma directa `index.html` en raíz lista para abrir con doble clic (`file://`). Lista para vincular Supabase cloud y compilado Capacitor.
> Contrato de continuación: este documento permite que cualquier modelo de IA retome el trabajo sin perder contexto.

---

## 1. Contexto y decisiones tomadas

| Punto | Decisión |
|-------|----------|
| Prototipo anterior | `prototipo1/` queda **congelado como referencia** (offline, IndexedDB, sin backend). No se toca más. |
| Nuevo proyecto | `prototipo2/` — app **online** con Supabase + Auth, despliegue tipo Vercel, mobile con Capacitor. |
| Autenticación y seguridad | Top / más cautelosa posible: MFA, RLS estricto por `user_id`, firmas de URL temporales para fotos, cookies Secure/HttpOnly/SameSite, CSP sin `unsafe-inline`, rate limiting, auditoría. |
| Modelo de prendas | Pantalón, Jacket (denim/cuero/canvas/otro), Denim Shirt, Otro (soporta mezclilla y otros tipos de telas). Catálogo extensible de marcas (`garment_brands`, terminando con sastre **`Ronaldgr`**) y modelos (`garment_models`, terminando con **`SCM`**): cualquier marca o modelo nuevo ingresado por el usuario se guarda permanentemente al final de la lista. |
| Market / Comunidad | `market_listings`, `market_interactions`, `user_follows` para piezas de mezclilla y otros tipos de telas. RLS estricto. Fotos privadas. |
| Boots / patina tracking | **Opción B elegida**: app/módulo aparte para monetizar separado. No se integra en esta app (evita recarga y dos nichos distintos). |
| Monetización | Google Play Store (Android) + Mac App Store (iOS). Instalable gratuito visible en tienda; redirige al registro en línea. Compra Pro/Lifetime vía Play Billing / StoreKit, sincronizada a Supabase. |
| Sociedad anónima | **Constitución confirmada** (QCI Labs, Costa Rica, Ley N° 3284). Base legal: `https://github.com/syntax-hq/ConformacionSA` (hoja de ruta, plan de negocios, plan sociedad y desarrollo). La cuenta de desarrollador de Google Play / Apple y los contratos de Supabase/Vercel están a nombre de la S.A. |
| Memoria | Archivos `.md` locales + **Engram** (memoria persistente, ids 112-114, 129-133) y **Bitácora Debugging.md** en paralelo. Documento de mercado en `docs/analisis del mercado y competencia.html`. |

---

## 2. Arquitectura objetivo (resumen)

```
Frontend:  Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS + versión autónoma directa `index.html` (`file://`)
Backend:   Supabase (PostgreSQL + Auth con MFA + Storage privado `garment-photos` + RLS estricto) / `dev-client.ts` local
Despliegue: Vercel (web), Capacitor (iOS + Android WebView)
Pagos:     Google Play Billing (Android) / StoreKit (iOS) — `denim_fading_tracker_pro_lifetime` → plan en Supabase
IA opcional: Groq / OpenRouter (igual que el trabajo CORTEX-MSC)
```

Tablas clave (con RLS por `user_id`): `profiles`, `garment_brands`, `garments`, `wear_events`, `care_events`, `storage_lapses`, `market_listings`, `market_interactions`, `user_follows`, `audit_log`.

---

## 3. Hoja de ruta de implementación

| Fase | Tarea | Estado | Entregable |
|------|-------|--------|------------|
| F1 | Estructura de carpetas y archivos base (Next.js 16 + Supabase + Capacitor) | ✅ Hecho | `prototipo2/` completo |
| F2 | Migración SQL `001_initial.sql` con RLS en Supabase | ✅ Hecho | `supabase/migrations/001_initial.sql` |
| F3 | Pantalla de login / registro con Supabase Auth | ✅ Hecho (modo dev) | `src/app/login/page.tsx`, `src/app/register/page.tsx` |
| F4 | Ficha de prenda (alta, edición, listado) con catálogo extensible de marcas (`Ronaldgr` al final) y modelos (`SCM` al final) | ✅ Hecho (modo dev + `index.html`) | `src/components/garments/`, `index.html` |
| F5 | Registro de uso (posturas), cuidado/lavado, **reparaciones (zurcido/darning, sashiko) y modificaciones de sastrería (tapering, chainstitch, taller, costo)**, reportería (gráficos con ejes X/Y explícitos, evolución fotográfica sin EXIF, comparativa, galería, lapsos, exportación PDF/HTML y Guía de Uso) | ✅ Hecho (modo dev + `index.html`) | `src/app/report/page.tsx`, `src/app/guide/page.tsx`, `src/components/garments/care-event-form.tsx`, `src/components/report/`, `src/lib/telemetry.ts`, `src/lib/photos.ts`, `index.html` |
| F6 | Market / Comunidad de prendas (filtros, favoritos, Q&A y detalle `/market/[id]`) | ✅ Hecho (modo dev + `index.html`) | `src/components/market/`, `src/app/market/[id]/page.tsx`, `index.html` |
| F7 | Capacitor: Android + iOS, Play Billing / StoreKit | ⏳ Pendiente | `android/`, `ios/` |
| F8 | Política de privacidad + Data Safety para Google Play | ✅ Hecho | `docs/POLITICA_PRIVACIDAD.md`, `docs/DATA_SAFETY.md` |
| F9 | Verificación de identidad organizacional de QCI Labs en Play Console (escritura de constitución, representante autorizado) + perfil de pagos de comercio (merchant account) con cuenta bancaria a nombre de la S.A. | ⏳ Pendiente | — |
| F10 | Publicación en producción (QCI Labs como titular legal de la app en tiendas) | ⏳ Pendiente | — |

---

## 4. Reglas de oro (para no volver a cometer errores)

1. **RLS primero**: cada tabla nueva debe tener políticas de Row Level Security por `user_id` antes de insertar datos.
2. **Fotos privadas**: bucket privado de Supabase, acceso solo vía signed URL con expiración corta. Nunca fotos públicas.
3. **Cookies de sesión**: Secure, HttpOnly, SameSite=Strict.
4. **Validación con Zod**: todas las entradas de usuario validadas en servidor y cliente.
5. **No exponer secrets**: `.env` nunca se commitea. Solo `.env.example` con placeholders (si la política lo permite).
6. **IDEs y paridad i18n**: si se añade un idioma, todas las claves deben ser simétricas en todos los idiomas.
7. **Bitácora de debugging**: registrar cada fallo, causa, fix, commit y evidencia en `Bitácora Debugging.md`.
8. **Cierre de cada etapa / comando `"haga las anotaciones"` (proceso obligatorio)**:
   - a) Anotar en **Engram** (memoria persistente del proyecto) lo completado, decisiones, archivos tocados y reglas aprendidas.
   - b) Actualizar la **Bitácora Debugging.md** con lo hecho, fallos encontrados, fixes aplicados y evidencia verificable.
   - c) Actualizar **PLAN_DE_ACCION.md** si cambió algún entregable, regla o fase.
   - d) **Git:** esperar a que el usuario indique explícitamente cuándo hacer commit/push al repositorio remoto (salvo que lo pida en el mismo mensaje).
9. **Gráficas con nombres de ejes claros**: toda gráfica en reportería o telemetría debe mostrar explícitamente el nombre de la variable y sus unidades en cada eje, sin necesidad del texto redundante "Eje X:" o "Eje Y:".

---

## 5. Cómo retomar este trabajo (cualquier modelo de IA)

1. Leer este archivo `PLAN_DE_ACCION.md`.
2. Leer `Bitácora Debugging.md` (entradas 13–21) para errores resueltos, reglas y arquitectura actual.
3. Revisar `docs/analisis del mercado y competencia.html` (TAM/SAM/SOM, benchmark vs. DENIMHEAD y roadmap competitivo).
4. Revisar `docs/PUBLICACION_PRODUCCION.md`, `docs/CHECKLIST_PLAY_STORE_SA.md`, `docs/POLITICA_PRIVACIDAD.md` y `docs/DATA_SAFETY.md`.
5. Revisar `supabase/migrations/001_initial.sql` (esquema + RLS) e `index.html` (versión autónoma directa en raíz).
6. Leer `prototipo1/REFERENCIA_CONGELADA.md` (qué no tocar, qué se reusa como referencia histórica).
7. Consultar **Engram** (`project: denim-fade-tracking`, observaciones `#129`–`#134`+) para contexto vivo.

---

## 6. Siguiente paso inmediato — Vincular Supabase y probar en localhost

1. Crear proyecto en Supabase (supabase.com).
2. Ejecutar `supabase/migrations/001_initial.sql` en el editor SQL de Supabase.
3. Crear archivo `.env` en la raíz de `prototipo2/` con:
   - NEXT_PUBLIC_SUPABASE_URL=<tu_url>
   - NEXT_PUBLIC_SUPABASE_ANON_KEY=<tu_clave_anon>
4. Reiniciar `npm run dev` en `localhost:3000`.
5. Probar login/registro, crear prenda, market, reporte.
6. `npm run type-check` y `npm run build`.
7. Commit del código.
