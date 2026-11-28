"use client";

import { useState, useEffect, useCallback } from "react";
import { useGarments } from "@/hooks/use-garments";
import { garmentSchema } from "@/lib/validations/garment";
import { z } from "zod";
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
  tipo_mezclilla: undefined,
  gramaje_valor: undefined,
  gramaje_unidad: "g",
  selvedge: false,
  bragueta: undefined,
  pre_lavado: false,
  talla_cintura: undefined,
  talla_largo: undefined,
  estado: "activo",
};

export function GarmentForm({
  mode = "create",
  garmentId,
  onSave,
  onCancel,
}: GarmentFormProps) {
  const { createGarment, updateGarment, brands, fetchBrands, loading: brandsLoading } =
    useGarments();
  const [values, setValues] = useState<z.infer<typeof garmentSchema>>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [showCustomBrand, setShowCustomBrand] = useState(false);
  const [brandCategoria, setBrandCategoria] = useState<string | undefined>();

  const isEdit = mode === "edit";

  // Cargar prenda si es edición
  useEffect(() => {
    if (isEdit && garmentId) {
      // En una versión real se cargaría por ID; aquí se deja vacío para crear
      setValues({ ...INITIAL_VALUES, fecha_inicio: new Date().toISOString().slice(0, 10) });
    }
  }, [isEdit, garmentId]);

  // Filtrar marcas por categoría del tipo de prenda
  const filteredBrands = brands.filter(
    (b) => !brandCategoria || b.categoria === brandCategoria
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

      // Sincronizar categoría de marca para filtrar combobox
      if (field === "tipo") {
        setBrandCategoria(value as string);
      }
    },
    [errors]
  );

  const handleBrandChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const val = e.target.value;
      setValues((prev) => ({ ...prev, marca: val, marca_otra: undefined }));
      setShowCustomBrand(val === "otra");
    },
    []
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      garmentSchema.parse(values);
      setErrors({});
      setSubmitting(true);

      if (isEdit && garmentId) {
        const { error } = await updateGarment(garmentId, values);
        if (error) throw error;
      } else {
        const { error } = await createGarment(values);
        if (error) throw error;
      }

      onSave?.();
    } catch (err: unknown) {
      if (err instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        err.errors.forEach((e) => {
          const path = e.path.join(".");
          fieldErrors[path] = e.message;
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
    { value: "pantalon", label: "Pantalón (jean / mezclilla)" },
    { value: "jacket", label: "Jacket / Chaqueta" },
    { value: "denim_shirt", label: "Camisa de mezclilla" },
    { value: "otro", label: "Otro tejido" },
  ];

  const isDenim = values.tipo === "pantalon" || values.tipo === "denim_shirt";
  const isJacket = values.tipo === "jacket";

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl">
      <h2 className="text-xl font-bold">
        {isEdit ? "Editar prenda" : "Nueva prenda"}
      </h2>

      {/* Tipo de prenda */}
      <div className="space-y-2">
        <label className="block text-sm font-medium">Tipo de prenda</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {tipoOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => handleChange("tipo", opt.value)}
              className={cn(
                "flex flex-col items-center p-3 rounded-lg border transition-colors",
                values.tipo === opt.value
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-input text-muted-foreground hover:bg-muted"
              )}
            >
              <span className="text-sm font-medium">{opt.label}</span>
            </button>
          ))}
        </div>
        <input type="hidden" name="tipo" defaultValue={values.tipo} />
      </div>

      {/* Fecha de inicio */}
      <div className="space-y-2">
        <label className="block text-sm font-medium">Fecha de inicio</label>
        <input
          type="date"
          required
          value={values.fecha_inicio}
          onChange={(e) => handleChange("fecha_inicio", e.target.value)}
          className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* Marca */}
      <div className="space-y-2">
        <label className="block text-sm font-medium">Marca</label>
        <select
          required
          value={values.marca}
          onChange={handleBrandChange}
          className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="">Seleccionar marca…</option>
          {filteredBrands.map((b) => (
            <option key={b.id} value={b.nombre}>
              {b.nombre}
            </option>
          ))}
          <option value="otra">Otra / Personalizada</option>
        </select>
      </div>

      {showCustomBrand && (
        <div className="space-y-2">
          <label className="block text-sm font-medium">Nombre de la marca</label>
          <input
            required
            value={values.marca_otra ?? ""}
            onChange={(e) =>
              handleChange("marca_otra", e.target.value || undefined)
            }
            placeholder="Ej. Mi marca personalizada"
            className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      )}

      {/* Campos denim (pantalón y camisa) */}
      {isDenim && (
        <fieldset className="border border-input rounded-lg p-4 space-y-4">
          <legend className="text-sm font-bold px-2">Campos de mezclilla</legend>

          <div className="space-y-2">
            <label className="block text-sm font-medium">Tipo de mezclilla</label>
            <div className="flex gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="tipo_mezclilla"
                  value="RAW"
                  checked={values.tipo_mezclilla === "RAW"}
                  onChange={() => handleChange("tipo_mezclilla", "RAW")}
                />
                RAW
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="tipo_mezclilla"
                  value="No RAW"
                  checked={values.tipo_mezclilla === "No RAW"}
                  onChange={() => handleChange("tipo_mezclilla", "No RAW")}
                />
                No RAW
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium">Gramaje</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={values.gramaje_valor ?? ""}
                  onChange={(e) =>
                    handleChange(
                      "gramaje_valor",
                      e.target.value ? Number(e.target.value) : undefined
                    )
                  }
                  className="flex-1 rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <select
                  value={values.gramaje_unidad}
                  onChange={(e) =>
                    handleChange("gramaje_unidad", e.target.value)
                  }
                  className="rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="g">g</option>
                  <option value="oz">oz</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={values.selvedge ?? false}
                  onChange={() => handleChange("selvedge", !values.selvedge)}
                />
                Selvedge
              </label>
            </div>
          </div>
        </fieldset>
      )}

      {/* Campos jacket */}
      {isJacket && (
        <fieldset className="border border-input rounded-lg p-4 space-y-4">
          <legend className="text-sm font-bold px-2">Campos de chaqueta</legend>

          <div className="space-y-2">
            <label className="block text-sm font-medium">Subtipo</label>
            <select
              value={values.subtipo_jacket ?? ""}
              onChange={(e) =>
                handleChange(
                  "subtipo_jacket",
                  e.target.value || undefined
                )
              }
              className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">Seleccionar…</option>
              <option value="denim">Denim</option>
              <option value="cuero">Cuero</option>
              <option value="canvas">Canvas</option>
              <option value="otro">Otro</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium">Cierre</label>
            <select
              value={values.bragueta ?? ""}
              onChange={(e) =>
                handleChange("bragueta", e.target.value || undefined)
              }
              className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">Seleccionar…</option>
              <option value="buttonfly">Broches (buttonfly)</option>
              <option value="zipper">Cremallera (zipper)</option>
            </select>
          </div>
        </fieldset>
      )}

      {/* Tallas (solo pantalón) */}
      {values.tipo === "pantalon" && (
        <fieldset className="border border-input rounded-lg p-4 space-y-4">
          <legend className="text-sm font-bold px-2">Tallas</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium">Cintura (W)</label>
              <select
                value={values.talla_cintura ?? ""}
                onChange={(e) =>
                  handleChange("talla_cintura", e.target.value || undefined)
                }
                className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Seleccionar…</option>
                {[26, 28, 30, 32, 34, 36, 38, 40, 42, 44].map((w) => (
                  <option key={w} value={`W${w}`}>
                    W{w}
                  </option>
                ))}
                <option value="NS/NR">NS/NR</option>
                <option value="Otra">Otra</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium">Largo (L)</label>
              <select
                value={values.talla_largo ?? ""}
                onChange={(e) =>
                  handleChange("talla_largo", e.target.value || undefined)
                }
                className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Seleccionar…</option>
                {[28, 30, 32, 34, 36, 38].map((l) => (
                  <option key={l} value={`L${l}`}>
                    L{l}
                  </option>
                ))}
                <option value="NS/NR">NS/NR</option>
                <option value="Otro">Otro</option>
              </select>
            </div>
          </div>
        </fieldset>
      )}

      {/* Otros campos comunes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium">Modelo</label>
          <input
            value={values.modelo ?? ""}
            onChange={(e) => handleChange("modelo", e.target.value || undefined)}
            placeholder="Ej. 501, Trucker, Western…"
            className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium">Color</label>
          <input
            value={values.color ?? ""}
            onChange={(e) => handleChange("color", e.target.value || undefined)}
            placeholder="Ej. índigo oscuro, negro, camel…"
            className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      {errors._form && (
        <p className="text-sm text-destructive">{errors._form}</p>
      )}

      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          disabled={submitting}
          className={cn(
            "flex-1 py-2 rounded-lg font-medium disabled:opacity-50",
            submitting ? "bg-muted" : "bg-primary text-primary-foreground"
          )}
        >
          {submitting ? "Guardando…" : "Guardar prenda"}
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
