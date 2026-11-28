"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/types/database";

type MarketInteraction = Database["public"]["Tables"]["market_interactions"]["Row"];
type MarketInteractionInsert = Database["public"]["Tables"]["market_interactions"]["Insert"];

export function useMarketInteractions() {
  const [interactions, setInteractions] = useState<MarketInteraction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  const fetchInteractions = useCallback(async (listingId?: string) => {
    setLoading(true);
    let query = supabase.from("market_interactions").select("*");
    if (listingId) {
      query = query.eq("listing_id", listingId);
    }
    const { data, error: err } = await query.order("created_at", { ascending: false });
    if (err) {
      setError(err.message);
      setInteractions([]);
    } else {
      setInteractions(data ?? []);
      setError(null);
    }
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    fetchInteractions();
  }, [fetchInteractions]);

  const createInteraction = useCallback(async (interaction: MarketInteractionInsert) => {
    const { data, error: err } = await supabase
      .from("market_interactions")
      .insert(interaction)
      .select()
      .single();
    if (err) return { error: err };
    setInteractions((prev) => [data!, ...prev]);
    return { data, error: null };
  }, [supabase]);

  const deleteInteraction = useCallback(async (id: string) => {
    const { error: err } = await supabase
      .from("market_interactions")
      .delete()
      .eq("id", id);
    if (err) return { error: err };
    setInteractions((prev) => prev.filter((i) => i.id !== id));
    return { error: null };
  }, [supabase]);

  const hasLiked = (listingId: string, userId: string) => {
    return interactions.some(
      (i) => i.listing_id === listingId && i.user_id === userId && i.tipo === "like"
    );
  };

  return {
    interactions,
    loading,
    error,
    createInteraction,
    deleteInteraction,
    fetchInteractions,
    hasLiked,
  };
}
