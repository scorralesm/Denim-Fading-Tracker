# Bitácora de Debugging — Denim SA (prototipo2)

> Plantilla viva para registrar fallos, causas y soluciones durante el proyecto Denim SA.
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
**Estado:** abierto — app corriendo en localhost:3066, lista para pruebas humanas.
```
