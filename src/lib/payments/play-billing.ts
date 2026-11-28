import { createClient } from "@/lib/supabase/client";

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
 * Validates a Google Play purchase token against the Supabase Edge Function
 * using the user's authenticated session JWT (never exposing service_role on client).
 */
export async function validatePlayBillingReceipt(
  purchaseToken: string,
  productId: string
): Promise<{ valid: boolean; plan: "free" | "pro" }> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !anonKey) {
    throw new Error("Supabase no configurado para validación de pagos.");
  }

  const supabase = createClient();
  const { data: sessionData } = await supabase.auth.getSession();
  const accessToken = sessionData?.session?.access_token ?? anonKey;

  const response = await fetch(`${supabaseUrl}/functions/v1/validate-play-billing`, {
    method: "POST",
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ purchaseToken, productId }),
  });

  if (!response.ok) {
    throw new Error("Error validando compra de Google Play Billing.");
  }

  return response.json();
}
