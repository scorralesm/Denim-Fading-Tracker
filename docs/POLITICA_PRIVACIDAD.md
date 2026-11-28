# Política de Privacidad — Denim Fading Tracker

> Titular: **QCI Labs** (Sociedad Anónima, Costa Rica, Ley N° 3284)
> Aplicación: Denim Fading Tracker — Seguimiento de prendas y market/comunidad
> Plataformas: Web (Vercel), Android (Google Play Store), iOS (Mac App Store)

## 1. Responsable del tratamiento

**QCI Labs** es el responsable del tratamiento de los datos personales recopilados a través de la aplicación Denim Fading Tracker, su sitio web y sus versiones móviles.

## 2. Datos que recopilamos

La aplicación está diseñada bajo el principio **offline-first y privacidad por diseño**:

### 2.1 Datos de cuenta (autenticación)
- Correo electrónico (para autenticación con Supabase Auth).
- Contraseña (almacenada de forma hasheada por Supabase; QCI Labs no almacena contraseñas en texto plano).
- Nombre y plan (free / pro).

### 2.2 Datos de prendas y registros
- Ficha técnica de prendas: tipo, marca, modelo, color, fecha de inicio, tallas, gramaje, selvedge, bragueta, pre-lavado.
- Registros de uso (posturas): fecha, duración, actividades, almacenamiento, ventilador.
- Registros de cuidado/lavado: fecha, método, centrifugado, vinagre, aditivo, observaciones.
- Fotos: almacenadas en un **bucket privado de Supabase Storage**. Se accede solo mediante **signed URLs con expiración corta**. Se eliminan los metadatos EXIF/GPS antes de subir.

### 2.3 Datos del market / comunidad
- Anuncios de prendas en venta: título, tipo, marca, modelo, talla, estado, precio, condición, fotos, ubicación (opcional, solo ciudad/país).
- Interacciones: likes, comentarios, seguir usuarios.

### 2.4 Datos de pago
- QCI Labs **no maneja datos de tarjetas de crédito ni información de pago directamente**.
- Los pagos se procesan a través de **Google Play Billing** (Android) y **StoreKit** (iOS/Mac App Store).
- Solo se almacena el `store_receipt_token` (identificador de recibo de la tienda) para activar el plan Pro y permitir restaurar compras.

## 3. Finalidad del tratamiento

- Proveer el servicio de seguimiento de prendas y fading.
- Autenticar y gestionar cuentas de usuario.
- Habilitar el market/comunidad de prendas.
- Activar el plan Pro tras compra verificada en tiendas.
- Enviar notificaciones relacionadas con el servicio (opcional).

## 4. Base legal

- Ejecución de un contrato (términos de servicio entre el usuario y QCI Labs).
- Consentimiento del usuario (para fotos, ubicación, market).
- Interés legítimo (seguridad, prevención de fraude, auditoría).

## 5. Almacenamiento y seguridad

- Base de datos: Supabase (PostgreSQL) con **Row Level Security (RLS)** estricto por `user_id`. Cada usuario solo accede a sus propios datos.
- Fotos: bucket privado, acceso solo vía signed URL con expiración corta.
- Cookies de sesión: Secure, HttpOnly, SameSite=Strict.
- Rate limiting en endpoints críticos.
- CSP sin `unsafe-inline`.
- Auditoría de acciones críticas en tabla `audit_log`.

## 6. Derechos del usuario

El usuario puede:
- Acceder, rectificar y eliminar sus datos.
- Exportar sus datos (PDF/HTML autónomo desde la app).
- Solicitar la eliminación de su cuenta y todos sus datos asociados.
- Retirar el consentimiento en cualquier momento.

Para ejercer estos derechos, contactar a QCI Labs a través del canal de soporte indicado en la app.

## 7. Retención

- Los datos se conservan mientras el usuario mantenga su cuenta activa.
- Al eliminar la cuenta, se borran los datos personales asociados (salvo obligaciones legales de conservación).

## 8. Transferencias internacionales

Los datos se almacenan en servidores de Supabase (EE. UU. y otras regiones según configuración). Al usar la app, el usuario acepta esta transferencia.

## 9. Cookies y tecnologías similares

Se usan cookies de sesión para autenticación (Secure, HttpOnly, SameSite=Strict). No se usan cookies de rastreo ni publicidad de terceros.

## 10. Menores de edad

La app no está dirigida a menores de 13 años. No se recopilan datos de menores sabiamente.

## 11. Contacto

QCI Labs — Soporte: a través de la aplicación Denim Fading Tracker.

Última actualización: 2026
