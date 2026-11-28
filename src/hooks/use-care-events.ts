"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { DEV_DB_EVENT } from "@/lib/supabase/dev-client";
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
      setEvents(((data as CareEvent[]) ?? []).filter(Boolean));
      setError(null);
    }
    setLoading(false);
  }, [garmentId, supabase]);

  useEffect(() => {
    fetchCareEvents();

    const handleDbChange = (e: Event) => {
      const table = (e as CustomEvent<{ table?: string }>).detail?.table;
      if (!table || table === "care_events") {
        void fetchCareEvents();
      }
    };

    window.addEventListener(DEV_DB_EVENT, handleDbChange);
    return () => window.removeEventListener(DEV_DB_EVENT, handleDbChange);
  }, [fetchCareEvents]);

  const createCareEvent = useCallback(async (ev: CareEventInsert) => {
    const { data, error: err } = await supabase
      .from("care_events")
      .insert(ev)
      .select()
      .single();
    if (err) return { error: err };
    if (data) {
      setEvents((prev) => [data as CareEvent, ...prev.filter((e) => e.id !== (data as CareEvent).id)]);
    }
    return { data: data as CareEvent, error: null };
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
      if (data) {
        setEvents((prev) => prev.map((e) => (e.id === id ? (data as CareEvent) : e)));
      }
      return { data: data as CareEvent, error: null };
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
