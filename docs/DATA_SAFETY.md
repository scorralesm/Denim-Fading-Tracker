# Data Safety — Google Play Store

> Información para la sección "Seguridad de los datos" de la ficha de Denim Fading Tracker en Google Play Store.
> Titular: QCI Labs

## 1. ¿Recopila o comparte datos de usuarios?

No. La aplicación no recopila ni comparte datos de usuarios con terceros para fines publicitarios ni de marketing.

## 2. Tipos de datos recopilados

| Tipo de dato | ¿Recopilado? | ¿Opcional? | Propósito |
|-------------|-------------|-----------|-----------|
| Correo electrónico | Sí | No | Autenticación |
| Nombre | Sí | Sí | Perfil de usuario |
| Fotos de prendas | Sí | Sí | Registro visual de fading (bucket privado) |
| Ubicación (ciudad/país) | Sí | Sí | Market (opcional) |
| Datos de pago | No | — | Procesados por Google Play Billing |
| Identificador de dispositivo | No | — | No se recopila |
| Contactos | No | — | No se recopila |
| Historial de navegación | No | — | No se recopila |

## 3. ¿Se comparten datos con terceros?

No. Los datos no se venden ni se comparten con terceros, excepto los proveedores de infraestructura necesarios para el funcionamiento (Supabase, Vercel, Google Play, Apple App Store) bajo estrictos acuerdos de confidencialidad.

## 4. Seguridad de los datos

- Datos en tránsito: encriptados con TLS/HTTPS.
- Datos en reposo: encriptados en Supabase.
- Fotos: bucket privado, firmas de URL temporales.
- Eliminación de metadatos EXIF/GPS en fotos antes de subirlas.

## 5. ¿Pueden los usuarios eliminar sus datos?

Sí. Desde la app se puede eliminar la cuenta y todos los datos asociados.

## 6. ¿Está la app validada según una norma de seguridad global?

La app sigue buenas prácticas de seguridad (RLS, cookies Secure/HttpOnly, CSP, rate limiting), pero no tiene una certificación independiente a la fecha.

## 7. Categoría de destino en Google Play

La app se declara como **no dirigida a niños**.
