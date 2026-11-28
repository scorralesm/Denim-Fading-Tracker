"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/types/database";

type CareEvent = Database["public"]["Tables"]["care_events"]["Row"];
type CareEventInsert = Database["public"]["Tables"]["care_events"]["Insert"];
type CareEventUpdate = Database["public"]["Tables"]["care_events"]["Update"];

export function useCareEvents(garmentId?: string | null) {
  const [events, setEvents] = useState<CareEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  const fetchCareEvents = useCallback(async () => {
    if (!garmentId) {
      setEvents([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error: err } = await supabase
      .from("care_events")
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
    fetchCareEvents();
  }, [fetchCareEvents]);

  const createCareEvent = useCallback(async (ev: CareEventInsert) => {
    const { data, error: err } = await supabase
      .from("care_events")
      .insert(ev)
      .select()
      .single();
    if (err) return { error: err };
    setEvents((prev) => [data!, ...prev]);
    return { data, error: null };
  }, [supabase]);

  const updateCareEvent = useCallback(
    async (id: string, updates: CareEventUpdate) => {
      const { data, error: err } = await supabase
        .from("care_events")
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

  const deleteCareEvent = useCallback(async (id: string) => {
    const { error: err } = await supabase
      .from("care_events")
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
    createCareEvent,
    updateCareEvent,
    deleteCareEvent,
    fetchCareEvents,
  };
}
