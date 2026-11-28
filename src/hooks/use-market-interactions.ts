"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { DEV_DB_EVENT } from "@/lib/supabase/dev-client";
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
      setInteractions(((data as MarketInteraction[]) ?? []).filter(Boolean));
      setError(null);
    }
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    fetchInteractions();

    const handleDbChange = (e: Event) => {
      const table = (e as CustomEvent<{ table?: string }>).detail?.table;
      if (!table || table === "market_interactions") {
        void fetchInteractions();
      }
    };

    window.addEventListener(DEV_DB_EVENT, handleDbChange);
    return () => window.removeEventListener(DEV_DB_EVENT, handleDbChange);
  }, [fetchInteractions]);

  const createInteraction = useCallback(async (interaction: MarketInteractionInsert) => {
    const { data, error: err } = await supabase
      .from("market_interactions")
      .insert(interaction)
      .select()
      .single();
    if (err) return { error: err };
    if (data) {
      setInteractions((prev) => [data as MarketInteraction, ...prev.filter((i) => i.id !== (data as MarketInteraction).id)]);
    }
    return { data: data as MarketInteraction, error: null };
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

  const toggleLike = useCallback(
    async (listingId: string, userId: string) => {
      const existing = interactions.find(
        (i) => i.listing_id === listingId && i.user_id === userId && i.tipo === "like"
      );
      if (existing) {
        return deleteInteraction(existing.id);
      }
      return createInteraction({
        listing_id: listingId,
        user_id: userId,
        tipo: "like",
        contenido: null,
      });
    },
    [interactions, deleteInteraction, createInteraction]
  );

  const hasLiked = useCallback(
    (listingId: string, userId: string) => {
      return interactions.some(
        (i) => i.listing_id === listingId && i.user_id === userId && i.tipo === "like"
      );
    },
    [interactions]
  );

  const countLikes = useCallback(
    (listingId: string) => {
      return interactions.filter(
        (i) => i.listing_id === listingId && i.tipo === "like"
      ).length;
    },
    [interactions]
  );

  return {
    interactions,
    loading,
    error,
    createInteraction,
    deleteInteraction,
    toggleLike,
    fetchInteractions,
    hasLiked,
    countLikes,
  };
}
