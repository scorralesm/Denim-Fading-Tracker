"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { DEV_DB_EVENT } from "@/lib/supabase/dev-client";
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
      setEvents(((data as WearEvent[]) ?? []).filter(Boolean));
      setError(null);
    }
    setLoading(false);
  }, [garmentId, supabase]);

  useEffect(() => {
    fetchWearEvents();

    const handleDbChange = (e: Event) => {
      const table = (e as CustomEvent<{ table?: string }>).detail?.table;
      if (!table || table === "wear_events") {
        void fetchWearEvents();
      }
    };

    window.addEventListener(DEV_DB_EVENT, handleDbChange);
    return () => window.removeEventListener(DEV_DB_EVENT, handleDbChange);
  }, [fetchWearEvents]);

  const createWearEvent = useCallback(async (ev: WearEventInsert) => {
    const { data, error: err } = await supabase
      .from("wear_events")
      .insert(ev)
      .select()
      .single();
    if (err) return { error: err };
    if (data) {
      setEvents((prev) => [data as WearEvent, ...prev.filter((e) => e.id !== (data as WearEvent).id)]);
    }
    return { data: data as WearEvent, error: null };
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
      if (data) {
        setEvents((prev) => prev.map((e) => (e.id === id ? (data as WearEvent) : e)));
      }
      return { data: data as WearEvent, error: null };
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
