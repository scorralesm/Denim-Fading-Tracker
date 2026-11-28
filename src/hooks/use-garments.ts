"use client";

import { useState, useCallback, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { DEV_DB_EVENT } from "@/lib/supabase/dev-client";
import type { Database } from "@/types/database";

type Garment = Database["public"]["Tables"]["garments"]["Row"];
type GarmentInsert = Database["public"]["Tables"]["garments"]["Insert"];
type GarmentUpdate = Database["public"]["Tables"]["garments"]["Update"];
type Brand = Database["public"]["Tables"]["garment_brands"]["Row"];

export function useGarments() {
  const [garments, setGarments] = useState<Garment[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  const fetchGarments = useCallback(async () => {
    setLoading(true);
    const { data, error: err } = await supabase
      .from("garments")
      .select("*")
      .order("created_at", { ascending: false });
    if (err) {
      setError(err.message);
      setGarments([]);
    } else {
      setGarments(((data as Garment[]) ?? []).filter(Boolean));
      setError(null);
    }
    setLoading(false);
  }, [supabase]);

  const fetchBrands = useCallback(async (categoria?: string) => {
    let query = supabase
      .from("garment_brands")
      .select("*")
      .eq("activa", true)
      .order("nombre", { ascending: true });
    if (categoria) {
      query = query.eq("categoria", categoria);
    }
    const { data, error: err } = await query;
    if (err) {
      setError(err.message);
      setBrands([]);
    } else {
      setBrands((data as Brand[]) ?? []);
    }
  }, [supabase]);

  useEffect(() => {
    fetchGarments();
    fetchBrands();

    const handleDbChange = (e: Event) => {
      const table = (e as CustomEvent<{ table?: string }>).detail?.table;
      if (!table || table === "garments") {
        void fetchGarments();
      }
      if (!table || table === "garment_brands") {
        void fetchBrands();
      }
    };

    window.addEventListener(DEV_DB_EVENT, handleDbChange);
    return () => window.removeEventListener(DEV_DB_EVENT, handleDbChange);
  }, [fetchGarments, fetchBrands]);

  const createGarment = useCallback(async (garment: GarmentInsert) => {
    const { data, error: err } = await supabase
      .from("garments")
      .insert(garment)
      .select()
      .single();
    if (err) return { error: err };
    if (data) {
      setGarments((prev) => [data as Garment, ...prev.filter((g) => g.id !== (data as Garment).id)]);
    }
    return { data: data as Garment, error: null };
  }, [supabase]);

  const updateGarment = useCallback(
    async (id: string, updates: GarmentUpdate) => {
      const { data, error: err } = await supabase
        .from("garments")
        .update(updates)
        .eq("id", id)
        .select()
        .single();
      if (err) return { error: err };
      if (data) {
        setGarments((prev) =>
          prev.map((g) => (g.id === id ? (data as Garment) : g))
        );
      }
      return { data: data as Garment, error: null };
    },
    [supabase]
  );

  const deleteGarment = useCallback(async (id: string) => {
    const { error: err } = await supabase.from("garments").delete().eq("id", id);
    if (err) return { error: err };
    setGarments((prev) => prev.filter((g) => g.id !== id));
    return { error: null };
  }, [supabase]);

  const archiveGarment = useCallback(async (id: string) => {
    return updateGarment(id, { estado: "archivado", archivado_en: new Date().toISOString() });
  }, [updateGarment]);

  const unarchiveGarment = useCallback(async (id: string) => {
    return updateGarment(id, { estado: "en_pausa", archivado_en: null });
  }, [updateGarment]);

  const setActiveGarment = useCallback(async (id: string) => {
    const { error: err1 } = await supabase
      .from("garments")
      .update({ estado: "en_pausa" })
      .neq("estado", "archivado");
    if (err1) return { error: err1 };
    return updateGarment(id, { estado: "activo" });
  }, [supabase, updateGarment]);

  return {
    garments,
    brands,
    loading,
    error,
    createGarment,
    updateGarment,
    deleteGarment,
    archiveGarment,
    unarchiveGarment,
    setActiveGarment,
    fetchGarments,
    fetchBrands,
    activeGarment: garments.find((g) => g.estado === "activo") ?? garments.find((g) => g.estado !== "archivado"),
  };
}
