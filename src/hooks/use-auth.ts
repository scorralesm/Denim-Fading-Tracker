"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/types/database";

type Profile = Database["public"]["Tables"]["profiles"]["Row"];

const DEV_USER: Profile = {
  id: "dev-user-001",
  email: "purista@qcilabs.cr",
  nombre: "Purista Selvedge (Modo Local)",
  plan: "pro",
  pro_activated_at: "2026-03-01T00:00:00Z",
  store_receipt_token: null,
  mfa_enabled: true,
  created_at: "2026-03-01T00:00:00Z",
  updated_at: "2026-03-01T00:00:00Z",
};

function hasSupabaseEnv() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export function useAuth() {
  const [user, setUser] = useState<Profile | null>(
    hasSupabaseEnv() ? null : DEV_USER
  );
  const [loading, setLoading] = useState(hasSupabaseEnv());
  const supabase = createClient();

  const loadProfile = useCallback(async (uid: string | null) => {
    if (!uid) {
      setUser(null);
      setLoading(false);
      return;
    }
    if (!hasSupabaseEnv()) {
      setUser(DEV_USER);
      setLoading(false);
      return;
    }
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", uid)
      .single();
    if (error || !data) {
      setUser(null);
    } else {
      setUser(data as Profile);
    }
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    if (!hasSupabaseEnv()) {
      setUser(DEV_USER);
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }: { data: { session: { user?: { id: string } } | null } }) => {
      loadProfile(data.session?.user?.id ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event: string, session: { user?: { id: string } } | null) => {
      loadProfile(session?.user?.id ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase, loadProfile]);

  const signIn = async (email: string, password: string) => {
    if (!hasSupabaseEnv()) {
      setUser({
        ...DEV_USER,
        email: email || DEV_USER.email,
        nombre: email ? email.split("@")[0] : DEV_USER.nombre,
      });
      return { error: null };
    }
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { error };
  };

  const signUp = async (email: string, password: string) => {
    if (!hasSupabaseEnv()) {
      setUser({
        ...DEV_USER,
        email: email || DEV_USER.email,
        nombre: email ? email.split("@")[0] : DEV_USER.nombre,
      });
      return { error: null };
    }
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });
    return { error };
  };

  const signOut = async () => {
    if (!hasSupabaseEnv()) {
      setUser(null);
      return;
    }
    await supabase.auth.signOut();
    setUser(null);
  };

  return {
    user,
    loading,
    isAuthenticated: !!user,
    signIn,
    signUp,
    signOut,
    plan: user?.plan ?? "free",
    isPro: user?.plan === "pro",
    isDevMode: !hasSupabaseEnv(),
  };
}
