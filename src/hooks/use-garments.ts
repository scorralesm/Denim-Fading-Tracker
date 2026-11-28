"use client";

import { useState, useCallback, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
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
      setGarments(data ?? []);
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
      setBrands(data ?? []);
    }
  }, [supabase]);

  useEffect(() => {
    fetchGarments();
    fetchBrands();
  }, [fetchGarments, fetchBrands]);

  const createGarment = useCallback(async (garment: GarmentInsert) => {
    const { data, error: err } = await supabase
      .from("garments")
      .insert(garment)
      .select()
      .single();
    if (err) return { error: err };
    setGarments((prev) => [data!, ...prev]);
    return { data, error: null };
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
      setGarments((prev) =>
        prev.map((g) => (g.id === id ? data! : g))
      );
      return { data, error: null };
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

  const setActiveGarment = useCallback(async (id: string) => {
    // Primero desactivar todas las del usuario, luego activar esta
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
    setActiveGarment,
    fetchGarments,
    fetchBrands,
    activeGarment: garments.find((g) => g.estado === "activo"),
  };
}
