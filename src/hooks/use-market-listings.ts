"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/types/database";

type MarketListing = Database["public"]["Tables"]["market_listings"]["Row"];
type MarketListingInsert = Database["public"]["Tables"]["market_listings"]["Insert"];
type MarketListingUpdate = Database["public"]["Tables"]["market_listings"]["Update"];

export function useMarketListings() {
  const [listings, setListings] = useState<MarketListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  const fetchListings = useCallback(async () => {
    setLoading(true);
    const { data, error: err } = await supabase
      .from("market_listings")
      .select("*")
      .eq("estado", "activo")
      .order("created_at", { ascending: false });
    if (err) {
      setError(err.message);
      setListings([]);
    } else {
      setListings(data ?? []);
      setError(null);
    }
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  const createListing = useCallback(async (listing: MarketListingInsert) => {
    const { data, error: err } = await supabase
      .from("market_listings")
      .insert(listing)
      .select()
      .single();
    if (err) return { error: err };
    setListings((prev) => [data!, ...prev]);
    return { data, error: null };
  }, [supabase]);

  const updateListing = useCallback(
    async (id: string, updates: MarketListingUpdate) => {
      const { data, error: err } = await supabase
        .from("market_listings")
        .update(updates)
        .eq("id", id)
        .select()
        .single();
      if (err) return { error: err };
      setListings((prev) => prev.map((l) => (l.id === id ? data! : l)));
      return { data, error: null };
    },
    [supabase]
  );

  const deleteListing = useCallback(async (id: string) => {
    const { error: err } = await supabase
      .from("market_listings")
      .delete()
      .eq("id", id);
    if (err) return { error: err };
    setListings((prev) => prev.filter((l) => l.id !== id));
    return { error: null };
  }, [supabase]);

  return {
    listings,
    loading,
    error,
    createListing,
    updateListing,
    deleteListing,
    fetchListings,
  };
}
