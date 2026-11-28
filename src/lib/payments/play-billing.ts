/**
 * Integración Google Play Billing (Android, Capacitor).
 *
 * Flujo:
 * 1. Usuario presiona "Desbloquear Pro" en la app móvil.
 * 2. Se llama al plugin de Capacitor para abrir el flujo de compra de Play Store.
 * 3. Google Play devuelve un Purchase Token firmado.
 * 4. El token se envía a una Edge Function de Supabase para validación.
 * 5. Si es válido, se actualiza `profiles.plan = 'pro'` y `profiles.store_receipt_token`.
 * 6. La app web refleja el plan Pro en tiempo real.
 *
 * Nota: Este archivo es la definición de interfaz. La implementación nativa
 * se hace en `android/` con la librería oficial de Google Play Billing.
 */

export interface PlayBillingPurchase {
  purchaseToken: string;
  productId: string;
  purchaseTime: number;
  purchaseState: number;
}

export interface PlayBillingClient {
  connect(): Promise<void>;
  queryPurchases(): Promise<PlayBillingPurchase[]>;
  launchPurchaseFlow(productId: string): Promise<PlayBillingPurchase>;
}

/**
 * Valida un Purchase Token de Google Play contra una Edge Function de Supabase.
 * La Edge Function debe llamar a la API de Google Play Developer para verificar
 * el token y devolver si la compra es válida.
 */
export async function validatePlayBillingReceipt(
  purchaseToken: string,
  productId: string
): Promise<{ valid: boolean; plan: "free" | "pro" }> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("Supabase no configurado para validación de pagos");
  }

  const response = await fetch(`${supabaseUrl}/functions/v1/validate-play-billing`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${serviceRoleKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ purchaseToken, productId }),
  });

  if (!response.ok) {
    throw new Error("Error validando compra de Play Billing");
  }

  return response.json();
}
