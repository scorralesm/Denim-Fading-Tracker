import { createClient } from "@/lib/supabase/client";

export interface StoreKitPurchase {
  receiptData: string;
  productIdentifier: string;
}

/**
 * Validates an Apple StoreKit receipt against the Supabase Edge Function
 * using the user's authenticated session JWT (never exposing service_role on client).
 */
export async function validateStoreKitReceipt(
  receiptData: string,
  productIdentifier: string
): Promise<{ valid: boolean; plan: "free" | "pro" }> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !anonKey) {
    throw new Error("Supabase no configurado para validación de pagos.");
  }

  const supabase = createClient();
  const { data: sessionData } = await supabase.auth.getSession();
  const accessToken = sessionData?.session?.access_token ?? anonKey;

  const response = await fetch(`${supabaseUrl}/functions/v1/validate-storekit`, {
    method: "POST",
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ receiptData, productIdentifier }),
  });

  if (!response.ok) {
    throw new Error("Error validando compra de StoreKit.");
  }

  return response.json();
}
