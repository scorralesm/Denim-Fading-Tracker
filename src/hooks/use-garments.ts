"use client";

import { useState, useCallback, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { DEV_DB_EVENT, DEFAULT_MODELS } from "@/lib/supabase/dev-client";
import type { Database } from "@/types/database";

type Garment = Database["public"]["Tables"]["garments"]["Row"];
type GarmentInsert = Database["public"]["Tables"]["garments"]["Insert"];
type GarmentUpdate = Database["public"]["Tables"]["garments"]["Update"];
type Brand = Database["public"]["Tables"]["garment_brands"]["Row"];
type BrandInsert = Database["public"]["Tables"]["garment_brands"]["Insert"];

const MODELS_STORAGE_KEY = "denim_dev_garment_models";

function readLocalModels(): string[] {
  if (typeof window === "undefined") return DEFAULT_MODELS;
  try {
    const raw = localStorage.getItem(MODELS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // ignore
  }
  return DEFAULT_MODELS;
}

export function useGarments() {
  const [garments, setGarments] = useState<Garment[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [models, setModels] = useState<string[]>(DEFAULT_MODELS);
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
      .eq("activa", true);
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

  const createBrand = useCallback(
    async (brand: BrandInsert) => {
      const trimmed = brand.nombre.trim();
      if (!trimmed) return { data: null, error: null };
      const existing = brands.find(
        (b) => b.nombre.toLowerCase() === trimmed.toLowerCase()
      );
      if (existing) return { data: existing, error: null };

      const { data, error: err } = await supabase
        .from("garment_brands")
        .insert({
          nombre: trimmed,
          pais_origen: brand.pais_origen ?? "Personalizada",
          categoria: brand.categoria,
          activa: true,
        })
        .select()
        .single();
      if (err) return { data: null, error: err };
      if (data) {
        setBrands((prev) => [...prev, data as Brand]);
      }
      return { data: data as Brand, error: null };
    },
    [supabase, brands]
  );

  const addCustomModel = useCallback((modelName: string) => {
    const trimmed = modelName.trim();
    if (!trimmed || typeof window === "undefined") return;
    setModels((prev) => {
      if (prev.some((m) => m.toLowerCase() === trimmed.toLowerCase())) {
        return prev;
      }
      const next = [...prev, trimmed];
      try {
        localStorage.setItem(MODELS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  useEffect(() => {
    fetchGarments();
    fetchBrands();
    setModels(readLocalModels());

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
    models,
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
    createBrand,
    addCustomModel,
    activeGarment: garments.find((g) => g.estado === "activo") ?? garments.find((g) => g.estado !== "archivado"),
  };
}
