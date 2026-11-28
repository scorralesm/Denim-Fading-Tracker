# Checklist — Publicación de Denim SA en Google Play Store (QCI Labs S.A.)

> Titular: QCI Labs S.A. (Sociedad Anónima, Costa Rica, Ley N° 3284)
> App: Denim SA — Seguimiento de prendas y market/comunidad

## 1. Cuenta de desarrollador de Play Console (organización)

| Requisito | Estado | Notas |
|-----------|--------|-------|
| Cuenta de desarrollador tipo **organización** (no personal) | ⏳ Pendiente | A nombre de QCI Labs S.A. |
| Cuota de registro: $25 USD (pago único) | ⏳ Pendiente | Método de pago de la S.A. |
| Verificación de identidad organizacional | ⏳ Pendiente | Escritura de constitución de QCI Labs S.A. + documento de identidad del representante autorizado |
| Declaración de comerciante / no comerciante (EEUU/UK) | ⏳ Pendiente | Obligatorio antes del 1 de febrero de 2027 |

> Nota: Como es cuenta de organización, **NO aplica** el requisito de Closed Beta con 12-20 testers durante 14 días (eso es solo para cuentas personales creadas después del 13 de noviembre de 2023).

## 2. Perfil de pagos de comercio (Merchant Account)

| Requisito | Estado | Notas |
|-----------|--------|-------|
| Perfil de pagos de comercio en Google Payments Center | ⏳ Pendiente | A nombre de QCI Labs S.A. |
| Cuenta bancaria a nombre de QCI Labs S.A. | ⏳ Pendiente | Para recibir pagos mensuales de Google |
| Tipo de cuenta: negocio/organización | ⏳ Pendiente | No cuenta personal |

## 3. App y publicación

| Requisito | Estado | Notas |
|-----------|--------|-------|
| AAB firmado con keystore de QCI Labs S.A. | ⏳ Pendiente | `./gradlew bundleRelease` |
| Nombre de la app: Denim SA | ⏳ Pendiente | |
| Nombre del desarrollador: QCI Labs S.A. | ⏳ Pendiente | |
| Política de privacidad pública | ✅ Hecho | `docs/POLITICA_PRIVACIDAD.md` |
| Data Safety completada | ✅ Hecho | `docs/DATA_SAFETY.md` |
| Producto In-App: `denim_sa_pro_lifetime` (pago único, no consumible) | ⏳ Pendiente | En Play Console |
| Precio sugerido: $4.99 - $6.99 USD | ⏳ Pendiente | |

## 4. Validación de pagos (Edge Function de Supabase)

| Requisito | Estado | Notas |
|-----------|--------|-------|
| Edge Function `validate-play-billing` | ⏳ Pendiente | Valida Purchase Token con Google Play Developer API |
| Almacenamiento de `store_receipt_token` en `profiles` | ⏳ Pendiente | Tras compra válida, `plan = 'pro'` |

## 5. Apple App Store (futuro)

| Requisito | Estado | Notas |
|-----------|--------|-------|
| Cuenta de desarrollador de Apple a nombre de QCI Labs S.A. | ⏳ Pendiente | $99 USD/año |
| StoreKit para compra Pro/Lifetime | ⏳ Pendiente | |
| Edge Function `validate-storekit` | ⏳ Pendiente | Valida recibo con Apple |

## 6. Comandos para generar el AAB (Android)

```bash
# 1. Agregar Android (una sola vez)
npx cap add android

# 2. Sincronizar web con nativo
npx cap sync

# 3. Abrir en Android Studio y configurar keystore de firma
npx cap open android

# 4. Generar AAB para Play Store (desde Android Studio o Gradle)
cd android
./gradlew bundleRelease

# 5. Subir el .aab a Play Console > Versiones > Producción
```

## 7. Notas importantes

- El nombre legal que aparece en Play Store debe ser **QCI Labs S.A.** (exacto como en la escritura de constitución).
- Los pagos de compras in-app se depositan en la cuenta bancaria de la S.A.
- Google retiene su comisión (15% primer millón USD/año, 30% después).
- No se requiere Closed Beta para cuentas de organización.
