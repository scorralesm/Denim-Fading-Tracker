"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { DEV_DB_EVENT } from "@/lib/supabase/dev-client";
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
      setListings(((data as MarketListing[]) ?? []).filter(Boolean));
      setError(null);
    }
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    fetchListings();

    const handleDbChange = (e: Event) => {
      const table = (e as CustomEvent<{ table?: string }>).detail?.table;
      if (!table || table === "market_listings") {
        void fetchListings();
      }
    };

    window.addEventListener(DEV_DB_EVENT, handleDbChange);
    return () => window.removeEventListener(DEV_DB_EVENT, handleDbChange);
  }, [fetchListings]);

  const createListing = useCallback(async (listing: MarketListingInsert) => {
    const { data, error: err } = await supabase
      .from("market_listings")
      .insert(listing)
      .select()
      .single();
    if (err) return { error: err };
    if (data) {
      setListings((prev) => [data as MarketListing, ...prev.filter((l) => l.id !== (data as MarketListing).id)]);
    }
    return { data: data as MarketListing, error: null };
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
      if (data) {
        setListings((prev) => prev.map((l) => (l.id === id ? (data as MarketListing) : l)));
      }
      return { data: data as MarketListing, error: null };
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
