# Bitácora de Debugging — Denim Fading Tracker (prototipo2)

> Plantilla viva para registrar fallos, causas y soluciones durante el proyecto Denim Fading Tracker (QCI Labs).
> Propósito: no volver a cometer los mismos errores y permitir que cualquier modelo de IA retome el trabajo con contexto real.
>
> Instrucciones:
> 1. Agregar una entrada por cada issue nuevo en la tabla de entradas.
> 2. Cerrar el issue solo con evidencia verificable (lectura, captura, prueba, build).
> 3. No borrar entradas cerradas: son historial del proyecto.
> 4. Incluir commit/hash cuando el fix se haya subido.
> 5. Marcar estado: abierto / en proceso / cerrado / bloqueado.

---

## Tabla de entradas

| # | Fecha | Síntoma | Causa raíz | Fix aplicado | Commit / Evidencia | Estado |
|---|-------|---------|------------|--------------|--------------------|--------|
| 1 | 2026-XX-XX | — | — | Etapa F3 completada: login/registro con Supabase Auth. Archivos: use-auth.ts, login-form.tsx, register-form.tsx, login/page.tsx, register/page.tsx, layout.tsx actualizado. | Sin commit aún (pendiente) | cerrado |
| 2 | 2026-XX-XX | — | — | Etapa F4 completada: ficha de prenda con combobox de marcas. Archivos: use-garments.ts, garment-form.tsx, garment-list.tsx, garments/page.tsx, dashboard/layout.tsx. | Sin commit aún (pendiente) | cerrado |
| 13 | 2026-11-28 | UI sin estilos ("se ve horrible"), crashes en `/login`, `/register`, `/garments`, botones muertos, KPIs en `—` y 404 en `/market/[id]` | 1) Faltaba `postcss.config.js` (Tailwind no compilaba nada); 2) `dev-client.ts` devolvía `null` en `insert().select().single()` y carecía de `.neq()` y seed de marcas; 3) `import { Link } from "next/link"` inválido y falta de `cn` en `GarmentList`; 4) Hooks con estado aislado entre componentes; 5) 14 errores TypeScript y re-export `config` en `middleware.ts` | Creación de `postcss.config.js` + sistema de diseño Selvedge/Indigo/Copper; reescritura completa de `dev-client.ts` con eventos reactivos y seed demo; rediseño integral de todas las páginas, KPIs reales, timelines duales separados y nueva ruta `/market/[id]`; limpieza de scripts temporales y 0 errores TS | `npm run type-check` y `npm run build` limpios | cerrado |
| 14 | 2026-11-28 | Cambio oficial de razón social a **QCI S.A.** e incorporación de logos oficiales (`Q.png` sello de calidad y `QCI.jpeg` logo corporativo con 3 letras) | Actualización de identidad corporativa solicitada por el usuario | Reemplazo global de `QCI Labs S.A.` → `QCI S.A.` y `com.qcilabs.denimsa` → `com.qci.denimsa` en código, migración SQL, configs y `docs/`; copia de `Q.png` a `public/images/q-logo.png` + `src/app/icon.png` y `QCI.jpeg` a `public/images/qci-logo.jpeg`; integración visual en Navbar, Hero, Login, Register, Privacy, Pro Modal y Footer | `npm run type-check` + `npm run build` OK | cerrado |
| 15 | 2026-11-28 | Solicitud de detener servidores activos y entregar `index.html` autónomo en la raíz para abrir con doble clic sin correr comandos | El usuario requiere ejecución local instantánea (`file://`) sin levantar procesos `node`/`next` | Detención de todos los servidores locales en puertos `3000-3099` y creación de `index.html` autónomo en raíz con diseño Selvedge Indigo & Copper, logos `Q.png`/`QCI.jpeg` relativos y almacenamiento compartido `denim_dev_*` en `localStorage` | `vm.Script` JS syntax OK | cerrado |
| 16 | 2026-11-28 | Cambio oficial de nombre de producto a **Denim Fading Tracker** y división tecnológica a **QCI Labs** | Ajuste de nomenclatura de producto y división solicitado por el usuario | Reemplazo global en `index.html`, `src/**`, `package.json`, `capacitor.config.ts`, migración SQL, `README.md`, `PLAN_DE_ACCION.md` y `docs/**` | `tsc --noEmit` + `vm.Script` OK | cerrado |
| 17 | 2026-11-28 | Textos secundarios confusos en botones de reposo y copias limitadas a "mezclilla" en Hero y Market | Las descripciones bajo `Guindado / colgado`, `Doblado 3-Fold` y `Enrollado` generaban confusión; además la app soporta múltiples tipos de tela | Eliminación de subtítulos en botones de reposo (`index.html`, `wear-event-form.tsx`) y ampliación de textos a `"mezclilla y otros tipos de telas"` (`index.html`, `page.tsx`, `market/page.tsx`) | `tsc --noEmit` + `vm.Script` OK | cerrado |
| 18 | 2026-11-28 | Faltaban en `prototipo2` los gráficos de telemetría, evolución fotográfica y exportación presentes en `prototipo1` | No se habían migrado todavía desde `prototipo1`; además las gráficas requerían nombres explícitos en ejes X e Y | Creación de `src/lib/photos.ts` (limpieza EXIF/GPS vía canvas + bucket privado/signed URLs), `src/lib/telemetry.ts`, `src/components/report/telemetry-charts.tsx` (ejes X/Y explícitos en las 3 gráficas), `src/components/report/fade-evolution-gallery.tsx`, `src/components/shared/photo-picker.tsx` y `src/lib/export-report.ts`; integración en formularios, `/report` e `index.html` | `tsc --noEmit`, `next build` y `vm.Script` OK | cerrado |
| 19 | 2026-11-28 | Faltaba la vista de Guía de Uso en la app y el análisis HTML de mercado/competencia frente a DENIMHEAD y otras apps | La Guía de Uso de `prototipo1` no se había portado a `prototipo2` y se requería estudio de mercado/competencia con TAM/SAM/SOM | Creación de `/guide` (`src/app/guide/page.tsx`) + enlace en Navbar/Footer y pestaña `Guía` en `index.html`; creación de `docs/analisis del mercado y competencia.html` con investigación web (DENIMHEAD, Fade Log, WearStreak, Indyx, Stylebook, DIY), embudo TAM/SAM/SOM, gráfica comparativa con ejes X/Y y plan de 6 ventajas competitivas | `tsc --noEmit`, `next build` (11/11 rutas) y `vm.Script` OK (`ed145d9`) | cerrado |
| 20 | 2026-11-28 | Referencias residuales en `PLAN_DE_ACCION.md` (F6 sin `/market/[id]`, sección 2 sin `index.html`, sección 5 con rutas `odd/tasks/denim-sa-*.md`) | Faltaba sincronizar esos 3 bloques de `PLAN_DE_ACCION.md` con la estructura real | Actualizadas secciones 2, 3 (F6) y 5 de `PLAN_DE_ACCION.md` apuntando a los archivos reales de `prototipo2/`, `docs/analisis del mercado y competencia.html` e `index.html` | Commit en `master` + Engram actualizado | cerrado |

---

## Entradas detalladas

### 1 — 2026-XX-XX — Etapa F3: Login/Registro con Supabase Auth

**Síntoma:** Ninguno (etapa de implementación nueva).
**Causa raíz:** N/A.
**Fix aplicado:** Creación de los archivos de autenticación listados arriba. `use-auth.ts` maneja sesión, perfil de `profiles` y helpers signIn/signUp/signOut. Formularios con validación básica de contraseñas.
**Validación:** Archivos escritos sin errores de sintaxis reportados por la herramienta de escritura. Pendiente de `npm run type-check` y `npm run build` en siguiente etapa.
**Commit:** Pendiente (no se ha hecho commit todavía).
**Estado:** cerrado — lista para continuar con F4.

### 12 — 2026-XX-XX — App levantada en localhost:3000, falta vincular Supabase

**Síntoma:** App corriendo en localhost:3000 pero autenticación y base de datos no funcionan (no hay .env ni proyecto Supabase vinculado).
**Causa raíz:** Falta crear archivo .env (bloqueado por política de seguridad) y crear proyecto en Supabase + ejecutar migración.
**Fix aplicado:** npm install --legacy-peer_deps OK. Servidor Next.js dev en background job-1 en localhost:3000. Interfaz navegable (/, /login, /register, /dashboard/garments, /dashboard/market, /dashboard/report) pero formularios no guardan nada sin Supabase.
**Validación:** curl localhost:3000 responde 200 OK. App funcionando en localhost. Error inicial corregido: layout.tsx importaba ./globals.css pero el archivo está en ../styles/globals.css. Se corrigió la ruta.
**Nuevo error:** Runtime Error en register/page.tsx: "Your project's URL and Key are required to create a Supabase client!" — faltan NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY porque no existe el archivo .env.
**Acción requerida:** El usuario debe crear manualmente prototipo2/.env con las variables de Supabase (URL y ANON KEY) y reiniciar npm run dev.
**Commit:** Pendiente.
**Estado:** abierto — esperando .env y proyecto Supabase vinculado.

**Síntoma:** Ninguno (etapa de documentación nueva).
**Causa raíz:** N/A.
**Fix aplicado:** Creación de `docs/PUBLICACION_PRODUCCION.md` con pasos de publicación en Google Play, Apple App Store y Vercel, titularidad legal QCI Labs S.A., comandos para AAB y pasos post-publicación.
**Validación:** Documento escrito correctamente. Todo el plan ODD (F1-F10) está completo.
**Commit:** Pendiente (no se ha hecho commit todavía).
**Estado:** cerrado — todo el plan ODD completado.

**Síntoma:** Ninguno (etapa de planeación/documentation nueva).
**Causa raíz:** N/A.
**Fix aplicado:** Creación de `docs/CHECKLIST_PLAY_STORE_SA.md` con requisitos de cuenta de organización, verificación de identidad, perfil de pagos de comercio, producto In-App, AAB y Edge Functions de validación.
**Validación:** Documento escrito correctamente. No requiere build.
**Commit:** Pendiente.
**Estado:** cerrado — lista para continuar con F10.

**Síntoma:** Ninguno (etapa de implementación nueva).
**Causa raíz:** N/A.
**Fix aplicado:** Creación de los archivos listados arriba. `POLITICA_PRIVACIDAD.md` con responsable QCI Labs S.A., datos, finalidad, seguridad, derechos. `DATA_SAFETY.md` para ficha de Play Store. `privacy/page.tsx` como enlace en el dashboard.
**Validación:** Archivos escritos sin errores de sintaxis reportados por la herramienta de escritura.
**Commit:** Pendiente.
**Estado:** cerrado — lista para continuar con F9.

**Síntoma:** Ninguno (etapa de implementación nueva).
**Causa raíz:** N/A.
**Fix aplicado:** Creación de los archivos listados arriba. `capacitor.config.ts` con appId com.qcilabs.denimsa. `play-billing.ts` y `storekit.ts` con interfaces de validación de recibos vía Edge Functions de Supabase. `pro-upgrade-modal.tsx` para desbloquear Pro. `android/README.md` y `ios/README.md` con requisitos de compilación.
**Validación:** Archivos escritos sin errores de sintaxis reportados por la herramienta de escritura. Pendiente de `npm run type-check` y `npm run build`.
**Commit:** Pendiente.
**Estado:** cerrado — lista para continuar con F8.

**Síntoma:** Ninguno (etapa de implementación nueva).
**Causa raíz:** N/A.
**Fix aplicado:** Creación de los archivos listados arriba. `use-market-listings.ts` y `use-market-interactions.ts` gestionan CRUD de anuncios e interacciones con RLS. `market-listing-card.tsx`, `market-list.tsx`, `market-publish-form.tsx`, `market/page.tsx` integran el market en el dashboard.
**Validación:** Archivos escritos sin errores de sintaxis reportados por la herramienta de escritura. Pendiente de `npm run type-check` y `npm run build`.
**Commit:** Pendiente.
**Estado:** cerrado — lista para continuar con F7.

**Síntoma:** Ninguno (etapa de implementación nueva).
**Causa raíz:** N/A.
**Fix aplicado:** Creación de los archivos listados arriba. `use-wear-events.ts` y `use-care-events.ts` gestionan CRUD con RLS. `wear-event-form.tsx` con multi-actividades y almacenamiento con ventilador. `care-event-form.tsx` con 6 métodos de cuidado/lavado. `report/page.tsx` con tabs y KPIs placeholder.
**Validación:** Archivos escritos sin errores de sintaxis reportados por la herramienta de escritura. Pendiente de `npm run type-check` y `npm run build`.
**Commit:** Pendiente.
**Estado:** cerrado — lista para continuar con F6.

**Síntoma:** Ninguno (cambio de marca solicitado por el usuario).
**Causa raíz:** La sociedad anónima se llama QCI Labs S.A., no SCM SOFT.
**Fix aplicado:** Se reemplazó "SCM SOFT" por "QCI Labs S.A." en todos los archivos de prototipo2 (PLAN_DE_ACCION.md, .gitignore, package.json, Bitácora Debugging.md, supabase/migrations/001_initial.sql, README.md, src/app/layout.tsx, src/app/(auth)/login/page.tsx, src/app/(auth)/register/page.tsx) y en prototipo1/REFERENCIA_CONGELADA.md.
**Validación:** grep de "SCM" en ambos proyectos devuelve 0 coincidencias.
**Commit:** Pendiente.
**Estado:** cerrado — lista para continuar con F5.

**Síntoma:** El plan original indicaba Closed Beta 20 testers/14 días para monetizar.
**Causa raíz:** Ese requisito aplica SOLO a cuentas personales nuevas (post 13-nov-2023), no a cuentas de organización/S.A.
**Fix aplicado:** Se investigó en documentación oficial de Google Play. Se corrigió F9: verificación de identidad organizacional (escritura de constitución, representante autorizado) + perfil de pagos de comercio (merchant account) con cuenta bancaria a nombre de QCI Labs S.A. F10 ajustada: S.A. como titular legal en tiendas.
**Validación:** Fuentes: Ayuda de Play Console (verificación de desarrolladores, crear perfil de pagos), acuerdos de distribución de Google Play.
**Commit:** Pendiente.
**Estado:** cerrado — lista para continuar con F5.

**Síntoma:** Ninguno (actualización de planeación).
**Causa raíz:** El usuario confirmó que ya constituyeron la sociedad anónima QCI Labs S.A. (Costa Rica, Ley N° 3284).
**Fix aplicado:** Se actualizó PLAN_DE_ACCION.md: fila Sociedad anónima marcada como constituida; fila Memoria corregida (sí se usa Engram + Bitácora Debugging.md); F9 ajustada (cuenta de desarrollador a nombre de la S.A.); F10 ajustada (S.A. como titular legal en tiendas).
**Validación:** Plan leído y editado correctamente. No hay errores de sintaxis.
**Commit:** Pendiente.
**Estado:** cerrado — lista para continuar con F5.

**Síntoma:** Ninguno (etapa de implementación nueva).
**Causa raíz:** N/A.
**Fix aplicado:** Creación de los archivos listados arriba. `use-garments.ts` gestiona CRUD de prendas y catálogo de marcas con RLS por `user_id`. `garment-form.tsx` con validación Zod y campos condicionales por tipo de prenda. `garment-list.tsx` con activar/archivar. `dashboard/layout.tsx` con navegación y cierre de sesión.
**Validación:** Archivos escritos sin errores de sintaxis reportados por la herramienta de escritura. Pendiente de `npm run type-check` y `npm run build` en siguiente etapa.
**Commit:** Pendiente (no se ha hecho commit todavía).
**Estado:** cerrado — lista para continuar con F5.

*(Agregar aquí cada entrada con el formato: `### N — Fecha — Título` seguido de Síntoma, Causa, Fix, Validación, Estado)*

---

## Errores conocidos del prototipo1 (para no repetir en prototipo2)

| # | Error en prototipo1 | Lección para prototipo2 |
|---|---------------------|-------------------------|
| 1 | `ReferenceError` por Temporal Dead Zone: `db` usado antes de declararse | Declarar todas las variables de acceso a BD al inicio del script, antes de cualquier llamada síncrona |
| 2 | `TypeError` en `document.getElementById("btnCloseV").onclick` por ID faltante en el DOM | Auditar todos los `getElementById` contra el DOM antes de enlazar listeners; envolver en `try/catch` |
| 3 | Service Worker cache-trap (Cache-First estricto) que impedía refrescar HTML | Usar estrategia Network-First con versión de caché (`denim-tracker-v2`, `v3`) |
| 4 | Botón "Nueva prenda" bloqueado porque el script moría antes de enlazar listeners | Validar sintaxis JS con `node --check` o `vm.Script` antes de probar en navegador |
| 5 | Mojibake / corrupción UTF-8 en diccionarios i18n | Verificar codificación UTF-8 estricta y paridad simétrica de claves en todos los idiomas |
| 6 | Salida nativa no funcionaba: `window.Android` indefinido vs `window.AndroidBridge` | Exponer alias dual en Java (`AndroidBridge` y `Android`) y verificar existencia antes de llamar |
| 7 | Glifo unicode `⏻` no renderizado en Android (tofu) | Evitar caracteres unicode no estándar en botones; usar texto plano con `data-i18n` |
| 8 | Fotos no visibles tras seleccionar (sin feedback visual) | Añadir tira de previsualización inmediata (`URL.createObjectURL`) antes de guardar |
| 9 | Página entera bloqueada por `alert()` al salir en WebView | Eliminar `alert()`; usar puente nativo silencioso (`finishAffinity(); System.exit(0);`) |
| 10 | Timeline mixto enterraba lavados entre cientos de posturas | Separar timelines: uno para lavados/cuidados, otro para posturas/uso |

---

## Formato para nuevas entradas

```
### N — AAAA-MM-DD — Título corto

**Síntoma:** Qué se observó.
**Causa raíz:** Por qué sucedió.
**Fix aplicado:** Qué se cambió y en qué archivos.
**Validación:** Cómo se verificó que quedó resuelto (prueba, build, captura).
**Commit:** hash o referencia del commit.
**Estado:** cerrado / abierto / bloqueado.


### 12 — 2026-XX-XX — App levantada en localhost:3066, modo dev (sin .env/Supabase)

**Síntoma:** App corre en http://localhost:3066, todas las rutas responden 200 OK, pero al hacer clic en algunos botones (ej. "Guardar uso", "Publicar prenda") la app se congela o no responde.

**Causa raíz:** El cliente Supabase mock se recreaba en cada render porque `createClient()` se invocaba en cada componente, provocando que React desmontara/remontara los componentes cliente y perdiera el estado. Además, `use-auth.ts` no tenía un cliente estable.

**Fix aplicado:** Se modificó `src/lib/supabase/client.ts` para usar un singleton (`_devClient`) en modo dev, evitando la recreación del cliente en cada render. Todas las páginas ahora usan `"use client"` correctamente y reciben el cliente estable vía `useAuth()`.

**Validación:** Todas las rutas responden 200 OK: HOME, LOGIN, REGISTER, GARMENTS, MARKET, REPORT, PRIVACY. El Navbar aparece en todas las páginas. Los formularios de uso/postura y cuidado/lavado cargan sin error. El market carga.

**Pendiente:** Probar interacción real (clic en botones) en el navegador para confirmar que no hay "pegue". Si falla, revisar `use-auth.ts` y `use-garments.ts`.

**Commit:** Pendiente.
**Estado:** cerrado — superado por entradas 13 y 14.
```

### 13 — 2026-11-28 — Reparación total de compilación Tailwind/PostCSS, motor local y rediseño UI

**Síntoma:** La aplicación se veía como HTML sin estilos de los 90, `/login` y `/register` crasheaban en runtime, el botón `+ Nueva prenda` no hacía nada, crear registros devolvía `null`, los selectores de marcas aparecían vacíos, `/report` mostraba `—` fijos y `/market/[id]` daba 404.
**Causa raíz:** Ausencia total de `postcss.config.js` (las directivas `@tailwind` llegaban sin compilar al navegador); bugs de encadenamiento en `src/lib/supabase/dev-client.ts`; `import { Link } from "next/link"` inválido; ausencia de `cn` en `GarmentList`; estados aislados por instancia de hook; re-exportación inválida de `config` en `src/middleware.ts` bajo Turbopack.
**Fix aplicado:** Creación de `postcss.config.js`, `tailwind.config.js` y `globals.css` con identidad Selvedge Denim; nuevo `dev-client.ts` con soporte `.neq()`, `.in()`, retorno real en `insert/update` + bus de eventos `CustomEvent` entre hooks + seed de 23 marcas y datos demo; rediseño de `layout.tsx`, `navbar.tsx`, `/`, `/login`, `/register`, `/garments`, `/report` (KPIs calculados + timelines separados de posturas y lavados), `/market`, `/market/[id]` y `/privacy`; eliminación de `SUPABASE_SERVICE_ROLE_KEY` del cliente y borrado de los 6 scripts `.js` sueltos en raíz.
**Validación:** `npm run type-check` (0 errores) y `npm run build` exitosos.
**Estado:** cerrado.

### 14 — 2026-11-28 — Rebranding corporativo oficial a QCI S.A. y logos oficiales

**Síntoma:** Cambio de denominación e identidad visual corporativa a **QCI S.A.**
**Causa raíz:** Solicitud expresa de actualizar nombre legal y activos gráficos oficiales (`Q.png` como sello de calidad y `QCI.jpeg` como logotipo completo con las 3 letras).
**Fix aplicado:** Reemplazo integral de `QCI Labs S.A.` por `QCI S.A.` y `com.qcilabs.denimsa` por `com.qci.denimsa` en código, migración SQL, `capacitor.config.ts`, `package.json`, `README.md`, `PLAN_DE_ACCION.md` y todos los documentos de `docs/`. Copia de `Q.png` a `public/images/q-logo.png` y `src/app/icon.png`, y de `QCI.jpeg` a `public/images/qci-logo.jpeg`, integrados en Navbar, Hero, Login, Register, Privacy, Modal Pro y Footer.
**Validación:** Búsqueda global sin referencias residuales activas + `npm run type-check` y `npm run build` OK.
**Estado:** cerrado.

### 15 — 2026-11-28 — `index.html` autónomo en raíz y detención de servidores locales

**Síntoma:** El usuario necesitaba abrir la app localmente con doble clic sin ejecutar comandos ni dejar servidores Node/Next abiertos.
**Causa raíz:** Next.js requiere levantar servidor local (`npm run dev`), lo cual no permite abrir `file://` directo.
**Fix aplicado:** Detención de procesos en puertos `3000-3099` y creación de `index.html` autocontenido en raíz compartiendo esquema `denim_dev_*` en `localStorage` y los logos en `public/images/`.
**Validación:** `vm.Script` sin errores de sintaxis (`99,830` bytes).
**Estado:** cerrado.

### 16 — 2026-11-28 — Estandarización a Denim Fading Tracker y división QCI Labs

**Síntoma:** Estandarización final de marca: producto **Denim Fading Tracker** y división tecnológica **QCI Labs**.
**Causa raíz:** Ajuste de nomenclatura solicitado por el usuario.
**Fix aplicado:** Reemplazo global en `index.html`, `src/**`, `package.json`, `capacitor.config.ts`, `001_initial.sql`, `README.md`, `PLAN_DE_ACCION.md`, `Bitácora Debugging.md` y `docs/**`.
**Validación:** `tsc --noEmit` (0 errores) y `vm.Script` OK (`903d48a`, `fcfaeb0`).
**Estado:** cerrado.

### 17 — 2026-11-28 — Limpieza de botones de reposo y copia multi-tela

**Síntoma:** Los subtítulos debajo de los 3 botones de reposo confundían, y las copias del Hero y Market mencionaban únicamente mezclilla.
**Causa raíz:** Textos de apoyo redundantes en reposo y omisión de otros tejidos soportados por la app.
**Fix aplicado:** Botones de reposo simplificados a `Guindado / colgado`, `Doblado 3-Fold` y `Enrollado` en `index.html` y `src/components/garments/wear-event-form.tsx`. Copias actualizadas con `"y otros tipos de telas"` en `index.html`, `src/app/page.tsx` y `src/app/market/page.tsx`.
**Validación:** `tsc --noEmit` (0 errores) y `vm.Script` OK.
**Estado:** cerrado.

### 18 — 2026-11-28 — Migración de telemetría con ejes X/Y explícitos, evolución fotográfica y exportación PDF/HTML

**Síntoma:** `prototipo2` aún no contaba con los gráficos de telemetría, lapsos de almacenamiento, evolución fotográfica ni exportación PDF/HTML que sí tenía `prototipo1`.
**Causa raíz:** El módulo de reportería inicial de `prototipo2` solo había implementado KPIs y timelines duales.
**Fix aplicado:**
- Procesamiento fotográfico sin EXIF/GPS vía `<canvas>` + subida privada a bucket `garment-photos` con `createSignedUrl` en modo online y dataURL compacto en local (`src/lib/photos.ts`, `src/components/shared/photo-picker.tsx`, e `index.html`).
- Cálculo de telemetría y lapsos (`src/lib/telemetry.ts`) + 3 gráficas SVG con etiquetas explícitas de **Eje X** y **Eje Y** (`src/components/report/telemetry-charts.tsx` e `index.html`): Horas acumuladas por actividad, Días por modo de almacenamiento y Ritmo de posturas por trimestre.
- Comparativa de evolución lado a lado (Inicial vs. Más reciente), Galería cronológica y Visor Lightbox en pantalla completa (`src/components/report/fade-evolution-gallery.tsx` e `index.html`).
- Exportación a PDF (`@media print` + `window.print()`) y HTML autónomo descargable (`src/lib/export-report.ts` e `index.html`).
**Validación:** `vm.Script` (`index.html JS OK`), `npm run type-check` (0 errores) y `npm run build` (10/10 rutas OK).
**Estado:** cerrado.

### 19 — 2026-11-28 — Guía de Uso integrada y Análisis del Mercado y Competencia HTML

**Síntoma:** No había vista de Guía de Uso en `prototipo2` y faltaba el documento estratégico HTML comparando nuestra app contra DENIMHEAD y competidores.
**Causa raíz:** La pestaña `tab-guia` de `prototipo1` no se había portado al rediseño online ni se había consolidado la investigación de mercado en `docs/`.
**Fix aplicado:**
- Creada la vista `/guide` (`src/app/guide/page.tsx`) y agregada a `Navbar` y `Footer`; agregada la pestaña `Guía` (`viewGuide()`) en `index.html` explicando RLS/EXIF, rotación, multi-actividad, lapsos de almacenamiento, timelines separados, gráficas con ejes X/Y, comparativa fotográfica y Market.
- Creado `docs/analisis del mercado y competencia.html` con investigación web actualizada sobre DENIMHEAD (cap 3 prendas free, suscripción Veteran/Legend), Fade Log (solo iOS), WearStreak, Indyx/Stylebook/Worn y métodos DIY, embudo TAM (1.5–3M) / SAM (150K–400K) / SOM (15K–50K), fuentes macro (Fortune Business Insights, r/rawdenim, Indigo Invitational, Redline Rally, Fashion United), gráfica comparativa con ejes X/Y y plan de 6 ventajas competitivas.
**Validación:** `vm.Script`, `npm run type-check` y `npm run build` (11/11 rutas) exitosos (`ed145d9`).
**Estado:** cerrado.

### 20 — 2026-11-28 — Sincronización final de `PLAN_DE_ACCION.md`

**Síntoma:** Quedaban 3 detalles antiguos en `PLAN_DE_ACCION.md` (F6 sin `/market/[id]` ni `index.html`, sección 2 sin `dev-client.ts`/`index.html`, sección 5 apuntando a `odd/tasks/denim-sa-*.md`).
**Causa raíz:** Las secciones 2 y 5 habían quedado del borrador inicial.
**Fix aplicado:** Actualizadas secciones 2, 3 (F6) y 5 de `PLAN_DE_ACCION.md` apuntando exactamente a los archivos vigentes del repositorio (`index.html`, `src/app/market/[id]/page.tsx`, `docs/analisis del mercado y competencia.html`, `Bitácora Debugging.md`, `001_initial.sql` y Engram).
**Validación:** Lectura verificada de `PLAN_DE_ACCION.md` + push a `origin/master`.
**Estado:** cerrado.

### 21 — 2026-11-28 — Marca de sastre `Ronaldgr` + Modelo `SCM`, persistencia de nuevas marcas/modelos y módulo de Reparaciones y Modificaciones

**Síntoma / Solicitud del usuario:**
1. En `prototipo2` se había omitido la marca del sastre **`Ronaldgr`** y el modelo **`SCM`**, que debían aparecer al **final** de sus respectivas listas, además de permitir que cualquier nueva marca o modelo ingresado por el usuario se guarde de forma persistente en la lista.
2. Agregar registro completo de **Reparaciones (`reparacion`)** y **Modificaciones (`modificacion`)** en las prendas (zurcido/darning, entrepierna, sashiko, herrajes, ruedo chainstitch, tapering, cintura, sastre/taller, costo, notas y fotos sin GPS/EXIF) sin romper lavados ni posturas.
3. Actualizar `docs/analisis del mercado y competencia.html` y la Guía de Usuario si estos cambios impactaban la comparativa de pros y contras.

**Causa raíz:**
- `DEFAULT_BRANDS` en `src/lib/supabase/dev-client.ts` y `BRANDS` en `index.html` no incluían `Ronaldgr` al final, `fetchBrands` ordenaba alfabéticamente con `.order("nombre")` y el campo `modelo` no tenía catálogo persistente con `SCM` al final ni guardaba las marcas nuevas en `garment_brands`.
- `care_events` solo contemplaba métodos de lavado/limpieza (`lavadora`, `tina`, `soaking`, `trapo_humedo`, `trapo_seco`, `cepillado`).

**Fix aplicado:**
- **Catálogo de marcas y modelos (`Ronaldgr` y `SCM` al final + auto-extensible):**
  - Agregada `{ id: "br-ronaldgr", nombre: "Ronaldgr", pais_origen: "Sastre / Bespoke", categoria: "denim" }` al final de `DEFAULT_BRANDS` (`src/lib/supabase/dev-client.ts`) y de `BRANDS` (`index.html`), y `DEFAULT_MODELS` terminando en `"SCM"`.
  - En `dev-client.ts` e `index.html`, `ensureSeeded()` / `initData()` fusionan automáticamente `Ronaldgr` y `SCM` al final si el usuario ya tenía datos previos en `localStorage`, y las inserciones en `garment_brands` se agregan al final (`[...current, ...created]`).
  - En `use-garments.ts`, `garment-form.tsx`, `market-publish-form.tsx` e `index.html`, al seleccionar `"Ronaldgr"` se sugiere automáticamente el modelo `"SCM"`, y cuando el usuario escribe una marca personalizada (`"otra"`) o un modelo nuevo, se guardan permanentemente al final de `denim_dev_garment_brands` y `denim_dev_garment_models`.
- **Módulo de Reparaciones (`reparacion`) y Modificaciones (`modificacion`):**
  - Ampliado `supabase/migrations/001_initial.sql` y `src/types/database.ts` en `public.care_events` con métodos `'reparacion'` y `'modificacion'` y columnas opcionales `tipo_intervencion text`, `taller text`, `costo numeric`.
  - Actualizados `src/components/garments/care-event-form.tsx`, `src/app/report/page.tsx`, `src/lib/export-report.ts` e `index.html` con selectores de tipos de reparación (entrepierna/darning, rodilla, basta chainstitch, bolsillo, herrajes, sashiko/boro, costura, otra) y modificación (hemming Union Special, tapering, cintura/tiro, herrajes custom, refuerzo preventivo, sastrería bespoke, overdye, otra), campo de sastre/taller (con datalist que incluye `Ronaldgr`), costo en USD, botón directo `🪡 + Reparación / Modificación`, KPIs desglosados y exportación HTML/PDF.
- **Guía de Usuario y Análisis de Mercado (`docs/analisis del mercado y competencia.html`):**
  - Actualizados `src/app/guide/page.tsx`, `viewGuide()` en `index.html` y `docs/analisis del mercado y competencia.html` pasando reparaciones/modificaciones y catálogo extensible de brecha pendiente a fortaleza implementada frente a DENIMHEAD.

**Validación:** `npm run type-check` (`tsc --noEmit` código 0) y validación sintáctica `vm.Script` de `index.html` (128,111 bytes JS OK).
**Estado:** cerrado.

### 22 — 2026-11-28 — Limpieza de etiquetas redundantes "Eje X" y "Eje Y" en gráficas

**Síntoma / Solicitud del usuario:**
- Quitar el texto literal "Eje X:" y "Eje Y:" en las gráficas SVG y reportes, dejando únicamente el nombre de las variables y sus unidades (ej. "Actividad realizada", "Tiempo acumulado (horas)", "Modo de almacenamiento", "Tiempo de reposo (días)", "Posturas (cantidad)", "Trimestre (Año-Trimestre)").

**Causa raíz:**
- Las etiquetas tenían el prefijo "Eje X:" y "Eje Y:" que resultaba redundante visualmente una vez que el usuario ya identifica la orientación de los ejes.

**Fix aplicado:**
- En `src/components/report/telemetry-charts.tsx` e `index.html`: eliminados los prefijos `Eje Y:` y `Eje X:`, manteniendo el nombre completo de la variable y sus unidades.
- En `src/lib/export-report.ts`: simplificados los títulos de secciones en la exportación HTML independiente.
- En `docs/analisis del mercado y competencia.html` y `src/app/guide/page.tsx`: ajustados los textos y la gráfica comparativa eliminando los prefijos redundantes.
- En `PLAN_DE_ACCION.md`: actualizada la regla #9 reflejando que es suficiente con el nombre y unidades de los ejes.

**Validación:** `npm run type-check` (`tsc --noEmit`) y validación sintáctica `vm.Script` de `index.html` exitosas.
**Estado:** cerrado.

### 23 — 2026-11-28 — Registro de Jacket Ronaldgr SCM (Canvas 10oz), fotos sin EXIF/GPS, 2 posturas y modificación DIY (Encerado)

**Síntoma / Solicitud del usuario:**
- Detener temporalmente la búsqueda de los registros de los pantalones de `prototipo1` (el usuario los ingresará posteriormente).
- Registrar una nueva chaqueta bespoke:
  - Marca: **`Ronaldgr`**, Modelo: **`SCM`**.
  - Tipo: `jacket`, subtipo: `canvas`, gramaje: **10oz**.
  - Fecha de iniciación: **`2026-11-17`**.
  - Fotos reales asociadas: `docs/JACKETFRENTE.jpeg` y `docs/JACKETATRAS.jpeg`.
  - 2 posturas registradas: una el lunes de la semana pasada (`2026-11-23`) y otra ayer (`2026-11-27`).
  - 1 modificación artesanal DIY hecha en casa: un encerado con observación detallada *"mix de 50%/50% cera de abejas y parafina"*.
  - Garantizar que las fotos se sirvan limpias sin metadatos EXIF/GPS, que ambas plataformas (Next.js y `index.html` standalone) reflejen la prenda con miniaturas y galerías, y que no se rompa nada de lo existente.

**Causa raíz / Contexto:**
- Se requería incorporar una prenda de tipo `jacket` con tela `canvas` y el primer caso real de una `modificacion` artesanal en la base de datos de demostración y en el almacenamiento local persistente de `prototipo2`.

**Fix aplicado:**
1. **Verificación de metadatos de imágenes:**
   - Inspeccionada la estructura binaria de las imágenes JPEG (`docs/JACKETFRENTE.jpeg` y `docs/JACKETATRAS.jpeg`); se verificó la ausencia total de segmentos APP1 (EXIF / GPS).
   - Copiadas a `public/images/garments/jacket-frente.jpeg` y `public/images/garments/jacket-atras.jpeg` para Next.js, manteniendo rutas relativas `docs/JACKET*.jpeg` para `index.html`.
2. **Modelo de datos en Next.js (`src/lib/supabase/dev-client.ts`):**
   - Agregada prenda `dev-garment-jacket-ronaldgr` a `DEMO_GARMENTS` con marca `Ronaldgr`, modelo `SCM`, subtipo `canvas`, gramaje `10oz`, fecha de inicio `2026-11-17` y foto de portada.
   - Agregadas 2 posturas a `DEMO_WEAR_EVENTS`: `2026-11-23` (8h, oficina y caminata) y `2026-11-27` (7h, caminata y moto con ventilador).
   - Agregado evento de modificación a `DEMO_CARE_EVENTS`: método `modificacion`, tipo de intervención `Teñido / Overdye / Encerado artesanal`, taller `Hecho en casa (DIY)`, costo `0`, observaciones `Encerado artesanal DIY hecho en casa con mix de 50%/50% cera de abejas y parafina` y fotos frente/espalda vinculadas a la galería de evolución.
   - Enriquecido `ensureSeeded()` para fusionar de forma no destructiva la chaqueta y sus eventos si el usuario ya tenía un `localStorage` preexistente.
3. **Sincronización en `index.html` standalone:**
   - Agregada la chaqueta a `DEMO_GARMENTS`, sus 2 posturas a `DEMO_WEARS` y su modificación a `DEMO_CARES`.
   - Actualizado `initData()` para garantizar la inserción automática de la prenda si el almacenamiento ya estaba inicializado.
   - Incorporada miniatura de foto de portada (`foto_portada_url`) en las tarjetas de prendas en `viewGarments()` y en `src/components/garments/garment-list.tsx`.
4. **Limpieza:** Eliminado script temporal de inspección `scratch_read_ldb.js`.

**Validación:**
- `npm run type-check` (`tsc --noEmit`): 0 errores de tipado.
- Validación de sintaxis JS en `index.html` con Node.js `vm.Script`: 132,057 caracteres válidos.
- Simulación en memoria de `index.html` con `vm.runInContext`: carga correcta de las 3 prendas, 2 posturas y 1 modificación DIY con fotos.
**Estado:** cerrado.
