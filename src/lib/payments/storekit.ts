/**
 * Integración StoreKit (iOS, Capacitor).
 *
 * Flujo:
 * 1. Usuario presiona "Desbloquear Pro" en la app móvil.
 * 2. Se llama al plugin de Capacitor para StoreKit (compra de producto in-app).
 * 3. Apple devuelve un recibo firmado.
 * 4. El recibo se envía a una Edge Function de Supabase para validación contra
 *    el servidor de verificación de recibos de Apple.
 * 5. Si es válido, se actualiza `profiles.plan = 'pro'` y `profiles.store_receipt_token`.
 * 6. La app web refleja el plan Pro en tiempo real.
 *
 * Nota: Este archivo es la definición de interfaz. La implementación nativa
 * se hace en `ios/` con StoreKit framework de Apple.
 */

export interface StoreKitPurchase {
  receiptData: string;
  productIdentifier: string;
}

/**
 * Valida un recibo de StoreKit contra una Edge Function de Supabase.
 * La Edge Function debe reenviar el recibo al servidor de verificación de Apple
 * y devolver si la compra es válida.
 */
export async function validateStoreKitReceipt(
  receiptData: string,
  productIdentifier: string
): Promise<{ valid: boolean; plan: "free" | "pro" }> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("Supabase no configurado para validación de pagos");
  }

  const response = await fetch(`${supabaseUrl}/functions/v1/validate-storekit`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${serviceRoleKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ receiptData, productIdentifier }),
  });

  if (!response.ok) {
    throw new Error("Error validando compra de StoreKit");
  }

  return response.json();
}
