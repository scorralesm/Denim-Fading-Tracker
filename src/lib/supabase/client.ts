import { createBrowserClient } from "@supabase/ssr";
import { createDevClient } from "./dev-client";

function hasSupabaseEnv() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

let _devClient: ReturnType<typeof createBrowserClient> | null = null;

export function createClient(): ReturnType<typeof createBrowserClient> {
  if (!hasSupabaseEnv()) {
    if (!_devClient) {
      _devClient = createDevClient() as unknown as ReturnType<typeof createBrowserClient>;
    }
    return _devClient;
  }

  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
