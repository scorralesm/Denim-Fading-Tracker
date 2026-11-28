import { createBrowserClient, isBrowser } from "@supabase/ssr";
import { createDevClient } from "./dev-client";

function hasSupabaseEnv() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export function createClient() {
  // Modo desarrollo: si no hay variables de Supabase, usa cliente mock con localStorage
  if (!hasSupabaseEnv()) {
    console.warn(
      "[Dev mode] No se configuraron NEXT_PUBLIC_SUPABASE_URL / ANON_KEY. Usando cliente mock con localStorage."
    );
    return createDevClient();
  }

  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
