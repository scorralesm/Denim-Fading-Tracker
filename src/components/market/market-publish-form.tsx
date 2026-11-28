"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useGarments } from "@/hooks/use-garments";
import { useMarketListings } from "@/hooks/use-market-listings";

interface MarketPublishFormProps {
  garmentId?: string;
  onSave?: () => void;
  onCancel?: () => void;
}

type MarketTipo = "pantalon" | "jacket" | "denim_shirt" | "botas" | "otro";
type EstadoPrenda = "nuevo" | "usado_poco" | "usado" | "muy_usado" | "restaurado";

const TIPOS: { value: MarketTipo; label: string }[] = [
  { value: "pantalon", label: "Pantalón / Jeans" },
  { value: "jacket", label: "Jacket / Chaqueta" },
  { value: "denim_shirt", label: "Camisa de mezclilla" },
  { value: "otro", label: "Otra prenda" },
];

const ESTADOS_PRENDA: { value: EstadoPrenda; label: string }[] = [
  { value: "nuevo", label: "Nuevo con etiquetas" },
  { value: "usado_poco", label: "Poco uso / 1 soak" },
  { value: "usado", label: "Usado con evolución limpia" },
  { value: "muy_usado", label: "Muy usado / Vintage fades" },
  { value: "restaurado", label: "Restaurado / Zurcido" },
];

export function MarketPublishForm({
  garmentId,
  onSave,
  onCancel,
}: MarketPublishFormProps) {
  const { user } = useAuth();
  const { brands, models, createBrand, addCustomModel } = useGarments();
  const { createListing } = useMarketListings();

  const [tipo, setTipo] = useState<MarketTipo>("pantalon");
  const [marca, setMarca] = useState("");
  const [marcaOtra, setMarcaOtra] = useState("");
  const [modelo, setModelo] = useState("");
  const [talla, setTalla] = useState("");
  const [estadoPrenda, setEstadoPrenda] = useState<EstadoPrenda>("usado_poco");
  const [precio, setPrecio] = useState("");
  const [moneda, setMoneda] = useState("USD");
  const [condicion, setCondicion] = useState("");
  const [ubicacion, setUbicacion] = useState("San José, Costa Rica");
  const [envio, setEnvio] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showCustomBrand, setShowCustomBrand] = useState(false);

  const uniqueBrands = Array.from(
    new Map(brands.map((b) => [b.nombre, b])).values()
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const finalBrand = showCustomBrand ? marcaOtra.trim() : marca.trim();
    if (!finalBrand) {
      setError("Selecciona o escribe la marca de la prenda.");
      return;
    }

    setSubmitting(true);
    try {
      if (showCustomBrand && marcaOtra.trim()) {
        await createBrand({
          nombre: marcaOtra.trim(),
          categoria: tipo === "pantalon" ? "denim" : tipo === "jacket" ? "jacket" : tipo === "denim_shirt" ? "denim_shirt" : "otro",
          pais_origen: "Personalizada",
        });
      }
      if (modelo.trim()) {
        addCustomModel(modelo.trim());
      }
      const { error: err } = await createListing({
        seller_user_id: user?.id ?? "dev-user-001",
        garment_id: garmentId || null,
        tipo,
        marca: finalBrand,
        modelo: modelo.trim() || null,
        talla: talla.trim() || null,
        estado_prenda: estadoPrenda,
        precio: precio ? Number(precio) : null,
        moneda,
        condicion: condicion.trim() || null,
        fotos: [],
        ubicacion: ubicacion.trim() || null,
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
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="border-b border-border pb-3">
        <h2 className="font-serif text-xl font-bold">Publicar pieza en el Market</h2>
        <p className="text-xs text-muted-foreground">
          Comparte medidas reales, número aproximado de posturas y remojos para compradores exigentes.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Categoría</label>
          <select
            required
            value={tipo}
            onChange={(e) => setTipo(e.target.value as MarketTipo)}
            className="input-field"
          >
            {TIPOS.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Marca</label>
          <select
            required
            value={marca}
            onChange={(e) => {
              setMarca(e.target.value);
              setShowCustomBrand(e.target.value === "otra");
            }}
            className="input-field"
          >
            <option value="">Seleccionar marca…</option>
            {uniqueBrands.map((b) => (
              <option key={b.id} value={b.nombre}>
                {b.nombre}
              </option>
            ))}
            <option value="otra">Otra / Marca artesanal…</option>
          </select>
        </div>
      </div>

      {showCustomBrand && (
        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Nombre de la marca</label>
          <input
            required
            value={marcaOtra}
            onChange={(e) => setMarcaOtra(e.target.value)}
            placeholder="Ej. Mister Freedom, Tanuki…"
            className="input-field"
          />
        </div>
      )}

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="space-y-1.5 sm:col-span-2">
          <label className="block text-sm font-medium">Modelo y gramaje</label>
          <input
            required
            list="market-models-datalist"
            value={modelo}
            onChange={(e) => setModelo(e.target.value)}
            placeholder="Ej. Momotaro 0405-SP 15.7oz, SCM…"
            className="input-field"
          />
          <datalist id="market-models-datalist">
            {models.map((m) => (
              <option key={m} value={m} />
            ))}
          </datalist>
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Talla real</label>
          <input
            required
            value={talla}
            onChange={(e) => setTalla(e.target.value)}
            placeholder="Ej. W32 L33 / M"
            className="input-field"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Estado</label>
          <select
            value={estadoPrenda}
            onChange={(e) => setEstadoPrenda(e.target.value as EstadoPrenda)}
            className="input-field"
          >
            {ESTADOS_PRENDA.map((e) => (
              <option key={e.value} value={e.value}>
                {e.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Precio</label>
          <div className="flex gap-2">
            <input
              type="number"
              min="0"
              step="1"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
              placeholder="180"
              className="input-field flex-1"
            />
            <select
              value={moneda}
              onChange={(e) => setMoneda(e.target.value)}
              className="input-field !w-24"
            >
              <option value="USD">USD</option>
              <option value="CRC">CRC</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Ubicación</label>
          <input
            value={ubicacion}
            onChange={(e) => setUbicacion(e.target.value)}
            placeholder="Ciudad, País"
            className="input-field"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-sm font-medium">
          Descripción, medidas planas e historial de lavados
        </label>
        <textarea
          rows={3}
          value={condicion}
          onChange={(e) => setCondicion(e.target.value)}
          placeholder="Cintura plana 41cm, tiro frontal 28cm, abertura de bota 19cm. Sin dobladillo cortado (chainstitch original)…"
          className="input-field"
        />
      </div>

      <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
        <input
          type="checkbox"
          checked={envio}
          onChange={() => setEnvio(!envio)}
          className="h-4 w-4 rounded border-input accent-primary"
        />
        Realizo envíos nacionales / internacionales
      </label>

      {error && (
        <p className="rounded-lg bg-destructive/10 border border-destructive/20 px-3 py-2 text-xs text-destructive">
          {error}
        </p>
      )}

      <div className="flex justify-end gap-3 pt-2 border-t border-border">
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-outline">
            Cancelar
          </button>
        )}
        <button type="submit" disabled={submitting} className="btn-copper">
          {submitting ? "Publicando…" : "Publicar en Market"}
        </button>
      </div>
    </form>
  );
}
