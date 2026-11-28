import { createBrowserClient, isBrowser } from "@supabase/ssr";
import { createDevClient } from "./dev-client";

function hasSupabaseEnv() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

// Singleton para modo dev: evita recrear el cliente en cada render
let _devClient: ReturnType<typeof createDevClient> | null = null;

export function createClient() {
  if (!hasSupabaseEnv()) {
    if (!_devClient) {
      _devClient = createDevClient();
    }
    return _devClient;
  }

  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
