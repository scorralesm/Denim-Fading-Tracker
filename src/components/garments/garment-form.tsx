"use client";

import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useGarments } from "@/hooks/use-garments";
import { garmentSchema } from "@/lib/validations/garment";
import { z } from "zod";
import { PhotoPicker } from "@/components/shared/photo-picker";
import type { StoredPhoto } from "@/lib/photos";
import { cn } from "@/lib/utils";

type GarmentFormMode = "create" | "edit";

interface GarmentFormProps {
  mode?: GarmentFormMode;
  garmentId?: string;
  onSave?: () => void;
  onCancel?: () => void;
}

const INITIAL_VALUES: z.infer<typeof garmentSchema> = {
  tipo: "pantalon",
  subtipo_jacket: undefined,
  marca: "",
  marca_otra: undefined,
  modelo: undefined,
  color: undefined,
  fecha_inicio: new Date().toISOString().slice(0, 10),
  tipo_mezclilla: "RAW",
  gramaje_valor: 15,
  gramaje_unidad: "oz",
  selvedge: true,
  bragueta: "buttonfly",
  pre_lavado: false,
  talla_cintura: undefined,
  talla_largo: undefined,
  estado: "activo",
};

function mapTipoToBrandCategory(tipo: string): "denim" | "jacket" | "denim_shirt" | "otro" {
  if (tipo === "pantalon") return "denim";
  if (tipo === "jacket") return "jacket";
  if (tipo === "denim_shirt") return "denim_shirt";
  return "otro";
}

export function GarmentForm({
  mode = "create",
  garmentId,
  onSave,
  onCancel,
}: GarmentFormProps) {
  const { user } = useAuth();
  const {
    garments,
    createGarment,
    updateGarment,
    brands,
    models,
    createBrand,
    addCustomModel,
  } = useGarments();
  const [values, setValues] = useState<z.infer<typeof garmentSchema>>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [showCustomBrand, setShowCustomBrand] = useState(false);
  const [coverPhotos, setCoverPhotos] = useState<StoredPhoto[]>([]);

  const isEdit = mode === "edit";

  useEffect(() => {
    if (isEdit && garmentId) {
      const target = garments.find((g) => g.id === garmentId);
      if (target) {
        const brandInCatalog = brands.some(
          (b) => b.nombre.toLowerCase() === String(target.marca || "").toLowerCase()
        );
        const isCustom = Boolean(target.marca_otra) && !brandInCatalog;
        setShowCustomBrand(isCustom);
        setValues({
          tipo: target.tipo,
          subtipo_jacket: target.subtipo_jacket ?? undefined,
          marca: isCustom ? "otra" : target.marca ?? "",
          marca_otra: isCustom ? target.marca_otra ?? undefined : undefined,
          modelo: target.modelo ?? undefined,
          color: target.color ?? undefined,
          fecha_inicio: target.fecha_inicio,
          tipo_mezclilla: target.tipo_mezclilla ?? undefined,
          gramaje_valor: target.gramaje_valor ?? undefined,
          gramaje_unidad: target.gramaje_unidad ?? "oz",
          selvedge: target.selvedge,
          bragueta: target.bragueta ?? undefined,
          pre_lavado: target.pre_lavado,
          talla_cintura: target.talla_cintura ?? undefined,
          talla_largo: target.talla_largo ?? undefined,
          estado: target.estado,
        });
        if (target.foto_portada_url) {
          setCoverPhotos([
            {
              id: `cover-${target.id}`,
              url: target.foto_portada_url,
              takenAt: target.fecha_inicio,
              label: "Foto inicial",
            },
          ]);
        } else {
          setCoverPhotos([]);
        }
      }
    }
  }, [isEdit, garmentId, garments, brands]);

  const targetCategory = mapTipoToBrandCategory(values.tipo);
  // Show all brands in catalog order (Ronaldgr & user-added brands stay at the end)
  const uniqueBrands = Array.from(
    new Map(brands.map((b) => [b.nombre, b])).values()
  );

  const handleChange = useCallback(
    (field: string, value: unknown) => {
      setValues((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[field];
          return next;
        });
      }
    },
    [errors]
  );

  const handleBrandChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const val = e.target.value;
      setValues((prev) => ({
        ...prev,
        marca: val,
        marca_otra: undefined,
        modelo:
          val.toLowerCase() === "ronaldgr" && !prev.modelo
            ? "SCM"
            : prev.modelo,
      }));
      setShowCustomBrand(val === "otra");
    },
    []
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const parsed = garmentSchema.parse(values);
      if (parsed.marca === "otra" && !parsed.marca_otra?.trim()) {
        setErrors({ marca_otra: "Escribe el nombre de la marca personalizada." });
        return;
      }

      setErrors({});
      setSubmitting(true);

      const resolvedBrand =
        parsed.marca === "otra" ? parsed.marca_otra?.trim() || "Otra" : parsed.marca;

      if (parsed.marca === "otra" && parsed.marca_otra?.trim()) {
        await createBrand({
          nombre: parsed.marca_otra.trim(),
          categoria: targetCategory,
          pais_origen: "Personalizada",
        });
      }

      if (parsed.modelo?.trim()) {
        addCustomModel(parsed.modelo.trim());
      }

      const payload = {
        ...parsed,
        marca: resolvedBrand,
        marca_otra: parsed.marca === "otra" ? parsed.marca_otra?.trim() ?? null : null,
        foto_portada_url: coverPhotos[0]?.url ?? null,
      };

      if (isEdit && garmentId) {
        const { error } = await updateGarment(garmentId, payload);
        if (error) throw error;
      } else {
        const { error } = await createGarment({
          ...payload,
          user_id: user?.id ?? "dev-user-001",
        });
        if (error) throw error;
      }

      onSave?.();
    } catch (err: unknown) {
      if (err instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        err.errors.forEach((issue) => {
          const path = issue.path.join(".");
          fieldErrors[path] = issue.message;
        });
        setErrors(fieldErrors);
      } else {
        setErrors({ _form: (err as Error).message });
      }
    } finally {
      setSubmitting(false);
    }
  };

  const tipoOptions = [
    { value: "pantalon", label: "Pantalón / Jeans", sub: "Selvedge, raw, corte clásico" },
    { value: "jacket", label: "Jacket / Chaqueta", sub: "Type I/II/III, cuero o canvas" },
    { value: "denim_shirt", label: "Denim Shirt", sub: "Western, workshirt, chambray" },
    { value: "otro", label: "Otra Prenda", sub: "Overalls, chaleco, pesado" },
  ];

  const isDenim = values.tipo === "pantalon" || values.tipo === "denim_shirt" || values.tipo === "jacket";
  const isJacket = values.tipo === "jacket";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div>
          <h2 className="font-serif text-xl font-bold">
            {isEdit ? "Editar ficha de prenda" : "Registrar nueva prenda"}
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Especificaciones técnicas para seguimiento preciso de desgaste.
          </p>
        </div>
      </div>

      {/* Tipo de prenda */}
      <div className="space-y-2">
        <label className="block text-sm font-medium">Categoría de prenda</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {tipoOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => handleChange("tipo", opt.value)}
              className={cn(
                "flex flex-col items-start p-3.5 rounded-xl border text-left transition-all",
                values.tipo === opt.value
                  ? "border-primary bg-primary/5 ring-1 ring-primary text-foreground"
                  : "border-border bg-background text-muted-foreground hover:bg-secondary/50"
              )}
            >
              <span className="text-sm font-semibold text-foreground">{opt.label}</span>
              <span className="text-xs text-muted-foreground">{opt.sub}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Marca + Modelo + Fecha */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Marca</label>
          <select
            required
            value={values.marca}
            onChange={handleBrandChange}
            className="input-field"
          >
            <option value="">Seleccionar casa / marca…</option>
            {uniqueBrands.map((b) => (
              <option key={b.id} value={b.nombre}>
                {b.nombre} {b.pais_origen ? `(${b.pais_origen})` : ""}
              </option>
            ))}
            <option value="otra">Otra / Marca artesanal…</option>
          </select>
          {errors.marca && <p className="text-xs text-destructive">{errors.marca}</p>}
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Fecha de estreno / inicio</label>
          <input
            type="date"
            required
            value={values.fecha_inicio}
            onChange={(e) => handleChange("fecha_inicio", e.target.value)}
            className="input-field"
          />
        </div>
      </div>

      {showCustomBrand && (
        <div className="space-y-1.5">
          <label className="block text-sm font-medium">
            Nombre de la nueva marca (se agregará al final de tu catálogo)
          </label>
          <input
            required
            value={values.marca_otra ?? ""}
            onChange={(e) => handleChange("marca_otra", e.target.value || undefined)}
            placeholder="Ej. Ronaldgr, Companion Denim, Soso Brothers…"
            className="input-field"
          />
          {errors.marca_otra && (
            <p className="text-xs text-destructive">{errors.marca_otra}</p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium">Modelo / Corte</label>
            <span className="text-[11px] text-muted-foreground">
              Elige de la lista o escribe uno nuevo
            </span>
          </div>
          <input
            list="garment-models-datalist"
            value={values.modelo ?? ""}
            onChange={(e) => handleChange("modelo", e.target.value || undefined)}
            placeholder="Ej. IH-634S, XX-019, 1955 501, SCM…"
            className="input-field"
          />
          <datalist id="garment-models-datalist">
            {models.map((m) => (
              <option key={m} value={m} />
            ))}
          </datalist>
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium">Tinte / Color</label>
          <input
            value={values.color ?? ""}
            onChange={(e) => handleChange("color", e.target.value || undefined)}
            placeholder="Ej. Índigo x Índigo, Kakishibu, Sulfuro negro…"
            className="input-field"
          />
        </div>
      </div>

      {/* Campos técnicos de tejido */}
      {isDenim && (
        <fieldset className="rounded-xl border border-border bg-secondary/25 p-4 space-y-4">
          <legend className="text-xs font-bold uppercase tracking-wider text-muted-foreground px-2">
            Especificaciones de Tejido
          </legend>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Estado del tejido
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["RAW", "No RAW"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => handleChange("tipo_mezclilla", t)}
                    className={cn(
                      "py-2 px-3 rounded-lg border text-xs font-semibold transition-colors",
                      values.tipo_mezclilla === t
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background border-input text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Gramaje / Peso
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  placeholder="21"
                  value={values.gramaje_valor ?? ""}
                  onChange={(e) =>
                    handleChange(
                      "gramaje_valor",
                      e.target.value ? Number(e.target.value) : undefined
                    )
                  }
                  className="input-field flex-1"
                />
                <select
                  value={values.gramaje_unidad ?? "oz"}
                  onChange={(e) => handleChange("gramaje_unidad", e.target.value)}
                  className="input-field !w-20"
                >
                  <option value="oz">oz</option>
                  <option value="g">g/m²</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pb-2">
              <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={values.selvedge ?? false}
                  onChange={() => handleChange("selvedge", !values.selvedge)}
                  className="h-4 w-4 rounded border-input accent-primary"
                />
                Orillo Selvedge
              </label>
              <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={values.pre_lavado ?? false}
                  onChange={() => handleChange("pre_lavado", !values.pre_lavado)}
                  className="h-4 w-4 rounded border-input accent-primary"
                />
                Sanforizado / One-wash
              </label>
            </div>
          </div>
        </fieldset>
      )}

      {isJacket && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Material de chaqueta</label>
            <select
              value={values.subtipo_jacket ?? ""}
              onChange={(e) => handleChange("subtipo_jacket", e.target.value || undefined)}
              className="input-field"
            >
              <option value="">Seleccionar…</option>
              <option value="denim">Mezclilla / Denim</option>
              <option value="cuero">Cuero / Horsehide</option>
              <option value="canvas">Canvas encerado / Duck</option>
              <option value="otro">Otro</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Cierre frontal</label>
            <select
              value={values.bragueta ?? ""}
              onChange={(e) => handleChange("bragueta", e.target.value || undefined)}
              className="input-field"
            >
              <option value="">Seleccionar…</option>
              <option value="buttonfly">Botones metálicos / Shanks</option>
              <option value="zipper">Cremallera / Zipper</option>
            </select>
          </div>
        </div>
      )}

      {values.tipo === "pantalon" && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Cintura (Waist)</label>
            <select
              value={values.talla_cintura ?? ""}
              onChange={(e) => handleChange("talla_cintura", e.target.value || undefined)}
              className="input-field"
            >
              <option value="">Seleccionar…</option>
              {[28, 29, 30, 31, 32, 33, 34, 36, 38, 40, 42].map((w) => (
                <option key={w} value={`W${w}`}>
                  W{w}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Largo (Inseam)</label>
            <select
              value={values.talla_largo ?? ""}
              onChange={(e) => handleChange("talla_largo", e.target.value || undefined)}
              className="input-field"
            >
              <option value="">Seleccionar…</option>
              {[28, 30, 32, 34, 36, 38].map((l) => (
                <option key={l} value={`L${l}`}>
                  L{l}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Bragueta</label>
            <select
              value={values.bragueta ?? ""}
              onChange={(e) => handleChange("bragueta", e.target.value || undefined)}
              className="input-field"
            >
              <option value="">Seleccionar…</option>
              <option value="buttonfly">Button-fly (Botones)</option>
              <option value="zipper">Zipper-fly (Cremallera)</option>
            </select>
          </div>
        </div>
      )}

      <PhotoPicker
        label="Foto inicial / portada de la prenda (opcional)"
        userId={user?.id ?? "dev-user-001"}
        garmentId={garmentId || "new-garment"}
        takenAt={values.fecha_inicio}
        multiple={false}
        photos={coverPhotos}
        onChange={setCoverPhotos}
      />

      {errors._form && (
        <p className="rounded-lg bg-destructive/10 border border-destructive/20 px-3 py-2 text-sm text-destructive">
          {errors._form}
        </p>
      )}

      <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2 border-t border-border">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="btn-outline"
          >
            Cancelar
          </button>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="btn-copper"
        >
          {submitting
            ? "Guardando ficha…"
            : isEdit
            ? "Guardar cambios"
            : "Guardar prenda en armario"}
        </button>
      </div>
    </form>
  );
}
