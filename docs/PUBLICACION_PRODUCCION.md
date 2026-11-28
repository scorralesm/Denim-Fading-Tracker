# Publicación en Producción — Denim Fading Tracker

> Titular legal: **QCI Labs** (Sociedad Anónima, Costa Rica, Ley N° 3284)
> App: Denim Fading Tracker — Seguimiento de prendas y market/comunidad

## 1. Titularidad legal

Todas las cuentas de desarrollador, contratos y pagos están a nombre de **QCI Labs**:
- Google Play Console: cuenta de organización QCI Labs
- Apple App Store Connect: cuenta de desarrollador QCI Labs (futuro).
- Supabase, Vercel: contratados por QCI Labs

## 2. Google Play Store — Producción

| Paso | Acción | Estado |
|------|--------|--------|
| 2.1 | Cuenta de desarrollador de organización verificada (QCI Labs) | ✅ F9 |
| 2.2 | Perfil de pagos de comercio (merchant account) con cuenta bancaria de la S.A. | ✅ F9 |
| 2.3 | Producto In-App `denim_fading_tracker_pro_lifetime` creado en Play Console (pago único, no consumible) | ✅ F9 |
| 2.4 | AAB firmado con keystore de QCI Labs (`./gradlew bundleRelease`) | ⏳ Pendiente |
| 2.5 | Subir AAB a Play Console > Versiones > Producción | ⏳ Pendiente |
| 2.6 | Rellenar ficha de tienda: nombre, descripción, capturas, icono, categoría | ⏳ Pendiente |
| 2.7 | Vincular Política de privacidad pública | ✅ F8 |
| 2.8 | Completar Data Safety | ✅ F8 |
| 2.9 | Publicar en producción | ⏳ Pendiente |

## 3. Apple App Store — Producción (futuro)

| Paso | Acción | Estado |
|------|--------|--------|
| 3.1 | Cuenta de desarrollador de Apple a nombre de QCI Labs ($99 USD/año) | ⏳ Pendiente |
| 3.2 | App Store Connect: crear app Denim Fading Tracker | ⏳ Pendiente |
| 3.3 | Build de iOS con Capacitor + StoreKit | ⏳ Pendiente |
| 3.4 | Enviar para revisión de Apple | ⏳ Pendiente |
| 3.5 | Publicar en App Store | ⏳ Pendiente |

## 4. Despliegue web (Vercel)

| Paso | Acción | Estado |
|------|--------|--------|
| 4.1 | Conectar repositorio GitHub a Vercel | ⏳ Pendiente |
| 4.2 | Configurar variables de entorno (.env) en Vercel | ⏳ Pendiente |
| 4.3 | Desplegar en producción (vercel.com) | ⏳ Pendiente |
| 4.4 | Configurar dominio personalizado (opcional) | ⏳ Pendiente |

## 5. Comandos para publicación Android

```bash
# 1. Instalar dependencias
npm install

# 2. Build de producción web
npm run build

# 3. Agregar Capacitor Android (una sola vez)
npx cap add android

# 4. Sincronizar
npx cap sync

# 5. Abrir en Android Studio y generar AAB firmado
npx cap open android
# En Android Studio: Build > Generate Signed Bundle / AAB
# Seleccionar keystore de QCI Labs

# 6. Subir el .aab resultante a Play Console
```

## 6. Después de la publicación

- Monitorear reseñas y calificaciones en Play Store.
- Responder tickets de soporte de usuarios.
- Gestionar restauraciones de compra (Restore Purchases) mediante `store_receipt_token`.
- Planificar actualizaciones: nuevas versiones del AAB/IPA pasan por revisión de tiendas.
- El plan ODD (`odd/tasks/denim-sa-plan-odd.md`) permite retomar el desarrollo con cualquier modelo de IA.

## 7. Contacto legal

QCI Labs — Sociedad Anónima, Costa Rica (Ley N° 3284). Soporte a través de la aplicación Denim Fading Tracker.
