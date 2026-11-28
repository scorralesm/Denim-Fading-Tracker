"use client";

import { useState, useCallback } from "react";
import { useMarketListings } from "@/hooks/use-market-listings";
import { cn } from "@/lib/utils";

interface MarketPublishFormProps {
  garmentId?: string;
  onSave?: () => void;
  onCancel?: () => void;
}

const TIPOS = [
  { value: "pantalon", label: "Pantalón" },
  { value: "jacket", label: "Jacket / Chaqueta" },
  { value: "denim_shirt", label: "Camisa de mezclilla" },
  { value: "botas", label: "Botas" },
  { value: "otro", label: "Otro" },
];

const ESTADOS_PRENDA = [
  { value: "nuevo", label: "Nuevo" },
  { value: "usado_poco", label: "Usado poco" },
  { value: "usado", label: "Usado" },
  { value: "muy_usado", label: "Muy usado" },
  { value: "restaurado", label: "Restaurado" },
];

export function MarketPublishForm({
  garmentId,
  onSave,
  onCancel,
}: MarketPublishFormProps) {
  const { createListing, loading } = useMarketListings();
  const [tipo, setTipo] = useState("pantalon");
  const [marca, setMarca] = useState("");
  const [marcaOtra, setMarcaOtra] = useState("");
  const [modelo, setModelo] = useState("");
  const [talla, setTalla] = useState("");
  const [estadoPrenda, setEstadoPrenda] = useState("usado");
  const [precio, setPrecio] = useState("");
  const [moneda, setMoneda] = useState("USD");
  const [condicion, setCondicion] = useState("");
  const [ubicacion, setUbicacion] = useState("");
  const [envio, setEnvio] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showCustomBrand, setShowCustomBrand] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const { error: err } = await createListing({
        seller_user_id: "", // se llena por auth en el backend/RLS
        garment_id: garmentId || null,
        tipo,
        marca: showCustomBrand ? (marcaOtra || undefined) : (marca || undefined),
        marca_otra: showCustomBrand ? (marcaOtra || undefined) : undefined,
        modelo: modelo || null,
        talla: talla || null,
        estado_prenda: estadoPrenda,
        precio: precio ? Number(precio) : null,
        moneda,
        condicion: condicion || null,
        fotos: [],
        ubicacion: ubicacion || null,
        envio,
        estado: "activo",
      });
      if (err) throw err;
      onSave?.();
    } catch (err: unknown) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl">
      <h2 className="text-xl font-bold">Publicar en el market</h2>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Tipo de prenda</label>
        <select
          required
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
          className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          {TIPOS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Marca</label>
        <select
          required
          value={marca}
          onChange={(e) => {
            setMarca(e.target.value);
            setShowCustomBrand(e.target.value === "otra");
          }}
          className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="">Seleccionar marca…</option>
          <option value="otra">Otra / Personalizada</option>
        </select>
      </div>

      {showCustomBrand && (
        <div className="space-y-2">
          <label className="block text-sm font-medium">Nombre de la marca</label>
          <input
            required
            value={marcaOtra}
            onChange={(e) => setMarcaOtra(e.target.value)}
            placeholder="Ej. Mi marca"
            className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium">Modelo</label>
          <input
            value={modelo}
            onChange={(e) => setModelo(e.target.value)}
            placeholder="Ej. 501, Trucker…"
            className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium">Talla</label>
          <input
            value={talla}
            onChange={(e) => setTalla(e.target.value)}
            placeholder="Ej. W32 L34, M, 42…"
            className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Estado de la prenda</label>
        <select
          value={estadoPrenda}
          onChange={(e) => setEstadoPrenda(e.target.value)}
          className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          {ESTADOS_PRENDA.map((e) => (
            <option key={e.value} value={e.value}>
              {e.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium">Precio</label>
          <div className="flex gap-2">
            <input
              type="number"
              min="0"
              step="0.01"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
              placeholder="0.00"
              className="flex-1 rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <select
              value={moneda}
              onChange={(e) => setMoneda(e.target.value)}
              className="rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="USD">USD</option>
              <option value="CRC">CRC</option>
            </select>
          </div>
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium">Condición</label>
          <input
            value={condicion}
            onChange={(e) => setCondicion(e.target.value)}
            placeholder="Detalles del estado (opcional)"
            className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Ubicación</label>
        <input
          value={ubicacion}
          onChange={(e) => setUbicacion(e.target.value)}
          placeholder="Ciudad, país (opcional)"
          className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={envio}
            onChange={() => setEnvio(!envio)}
            className="rounded bg-background border-input border focus:ring-ring"
          />
          <label className="text-sm font-medium">Hago envíos</label>
        </div>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          disabled={submitting}
          className={cn(
            "flex-1 py-2 rounded-lg font-medium disabled:opacity-50",
            submitting ? "bg-muted" : "bg-primary text-primary-foreground"
          )}
        >
          {submitting ? "Publicando…" : "Publicar en market"}
        </button>
        <button
          type="button"
          onClick={() => onCancel?.()}
          className="flex-1 py-2 rounded-lg font-medium border border-input text-muted-foreground hover:bg-muted"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
