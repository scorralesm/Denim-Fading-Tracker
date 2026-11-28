"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/types/database";

type WearEvent = Database["public"]["Tables"]["wear_events"]["Row"];
type WearEventInsert = Database["public"]["Tables"]["wear_events"]["Insert"];
type WearEventUpdate = Database["public"]["Tables"]["wear_events"]["Update"];

export function useWearEvents(garmentId?: string | null) {
  const [events, setEvents] = useState<WearEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  const fetchWearEvents = useCallback(async () => {
    if (!garmentId) {
      setEvents([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error: err } = await supabase
      .from("wear_events")
      .select("*")
      .eq("garment_id", garmentId)
      .order("fecha", { ascending: false });
    if (err) {
      setError(err.message);
      setEvents([]);
    } else {
      setEvents(data ?? []);
      setError(null);
    }
    setLoading(false);
  }, [garmentId, supabase]);

  useEffect(() => {
    fetchWearEvents();
  }, [fetchWearEvents]);

  const createWearEvent = useCallback(async (ev: WearEventInsert) => {
    const { data, error: err } = await supabase
      .from("wear_events")
      .insert(ev)
      .select()
      .single();
    if (err) return { error: err };
    setEvents((prev) => [data!, ...prev]);
    return { data, error: null };
  }, [supabase]);

  const updateWearEvent = useCallback(
    async (id: string, updates: WearEventUpdate) => {
      const { data, error: err } = await supabase
        .from("wear_events")
        .update(updates)
        .eq("id", id)
        .select()
        .single();
      if (err) return { error: err };
      setEvents((prev) => prev.map((e) => (e.id === id ? data! : e)));
      return { data, error: null };
    },
    [supabase]
  );

  const deleteWearEvent = useCallback(async (id: string) => {
    const { error: err } = await supabase
      .from("wear_events")
      .delete()
      .eq("id", id);
    if (err) return { error: err };
    setEvents((prev) => prev.filter((e) => e.id !== id));
    return { error: null };
  }, [supabase]);

  return {
    events,
    loading,
    error,
    createWearEvent,
    updateWearEvent,
    deleteWearEvent,
    fetchWearEvents,
  };
}
