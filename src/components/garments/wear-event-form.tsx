"use client";

import { useState, useCallback } from "react";
import { useGarments } from "@/hooks/use-garments";
import { useWearEvents } from "@/hooks/use-wear-events";
import { cn } from "@/lib/utils";

interface WearEventFormProps {
  garmentId: string;
  onSave?: () => void;
  onCancel?: () => void;
}

const ACTIVIDADES_BASE = [
  { value: "office", label: "Oficina / Office" },
  { value: "biking", label: "Bici / Biking" },
  { value: "run", label: "Correr / Running" },
  { value: "trail", label: "Trail / Trail running" },
  { value: "hike", label: "Senderismo / Hiking" },
  { value: "walk", label: "Caminata / Walking" },
  { value: "gym", label: "Gimnasio / Fuerza / Gym / Strength" },
  { value: "skate", label: "Skate / Skateboarding" },
  { value: "moto", label: "Moto / Motorsports" },
  { value: "jardin", label: "Jardín / Tareas / Chores" },
  { value: "conduciendo", label: "Conduciendo vehículo / Driving my car" },
  { value: "mecanico", label: "Mecánico" },
  { value: "lenador", label: "Leñador" },
  { value: "carpinteria", label: "Carpintería" },
  { value: "custom", label: "Personalizada…" },
];

const ALMACENAMIENTO_OPTIONS = [
  { value: "guindado", label: "Guindado" },
  { value: "doblado", label: "Doblado 3-fold" },
  { value: "enrollado", label: "Enrollado" },
];

export function WearEventForm({
  garmentId,
  onSave,
  onCancel,
}: WearEventFormProps) {
  const { setActiveGarment } = useGarments();
  const { createWearEvent, loading } = useWearEvents(garmentId);

  const [actividades, setActividades] = useState<{
    id: string;
    actividad: string;
    actividadCustom: string;
    h: string;
    m: string;
  }[]>([{ id: crypto.randomUUID(), actividad: "office", actividadCustom: "", h: "9", m: "0" }]);
  const [almacenamiento, setAlmacenamiento] = useState("guindado");
  const [ventilador, setVentilador] = useState(false);
  const [fanH, setFanH] = useState("12");
  const [fanM, setFanM] = useState("0");
  const [fecha, setFecha] = useState(new Date().toISOString().slice(0, 10));
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const totalMin = actividades.reduce(
    (acc, a) => acc + Number(a.h) * 60 + Number(a.m || 0),
    0
  );

  const addActividad = useCallback(() => {
    setActividades((prev) => [
      ...prev,
      { id: crypto.randomUUID(), actividad: "office", actividadCustom: "", h: "0", m: "0" },
    ]);
  }, []);

  const removeActividad = useCallback((id: string) => {
    if (actividades.length <= 1) return;
    setActividades((prev) => prev.filter((a) => a.id !== id));
  }, [actividades.length]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (totalMin <= 0) {
        setError("La duración total debe ser mayor a 0.");
        return;
      }

      const actividadPrincipal =
        actividades.find((a) => a.actividad === "custom")?.actividadCustom ||
        actividades[0]?.actividad ||
        "office";

      const { error: err } = await createWearEvent({
        garment_id: garmentId,
        fecha,
        duracion_min: totalMin,
        actividades: actividades.map((a) => ({
          actividad: a.actividad,
          actividad_custom: a.actividadCustom,
          h: Number(a.h),
          m: Number(a.m || 0),
        })),
        almacenamiento_modo: almacenamiento,
        ventilador,
        ventilador_horas_dia:
          ventilador ? Number(fanH) * 60 + Number(fanM || 0) : 0,
        fotos: [],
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
      <h2 className="text-xl font-bold">Registro de uso / postura</h2>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Fecha</label>
        <input
          type="date"
          required
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
          className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* Actividades */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium">Actividades del día</label>
          <button
            type="button"
            onClick={addActividad}
            className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded hover:bg-primary/90"
          >
            + Agregar actividad
          </button>
        </div>
        {actividades.map((a, idx) => (
          <div
            key={a.id}
            className="border border-input rounded-lg p-3 space-y-3 bg-card"
          >
            <div className="flex gap-2">
              <select
                value={a.actividad}
                onChange={(e) =>
                  setActividades((prev) =>
                    prev.map((x) =>
                      x.id === a.id
                        ? { ...x, actividad: e.target.value, actividadCustom: e.target.value === "custom" ? x.actividadCustom : "" }
                        : x
                    )
                  )
                }
                className="rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring flex-1"
              >
                {ACTIVIDADES_BASE.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {a.actividad === "custom" && (
                <input
                  type="text"
                  value={a.actividadCustom}
                  placeholder="Escribir actividad"
                  onChange={(e) =>
                    setActividades((prev) =>
                      prev.map((x) =>
                        x.id === a.id ? { ...x, actividadCustom: e.target.value } : x
                      )
                    )
                  }
                  className="rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              )}
              <button
                type="button"
                onClick={() => removeActividad(a.id)}
                disabled={actividades.length <= 1}
                className="text-xs text-destructive hover:bg-destructive/10 px-2 py-1 rounded disabled:opacity-50"
              >
                Quitar
              </button>
            </div>
            <div className="flex gap-2">
              <input
                type="number"
                min="0"
                max="99"
                placeholder="H"
                value={a.h}
                onChange={(e) =>
                  setActividades((prev) =>
                    prev.map((x) =>
                      x.id === a.id ? { ...x, h: e.target.value } : x
                    )
                  )
                }
                className="w-12 rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <input
                type="number"
                min="0"
                max="59"
                placeholder="M"
                value={a.m}
                onChange={(e) =>
                  setActividades((prev) =>
                    prev.map((x) =>
                      x.id === a.id ? { ...x, m: e.target.value } : x
                    )
                  )
                }
                className="w-12 rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-muted rounded-lg p-3">
        <div className="flex justify-between text-sm">
          <span>Tiempo total de la postura</span>
          <span className="font-mono font-semibold">
            {Math.floor(totalMin / 60)}:{String(totalMin % 60).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Almacenamiento */}
      <div className="space-y-2">
        <label className="block text-sm font-medium">Almacenamiento después de postura</label>
        <select
          value={almacenamiento}
          onChange={(e) => setAlmacenamiento(e.target.value)}
          className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          {ALMACENAMIENTO_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {/* Ventilador */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={ventilador}
            onChange={() => setVentilador(!ventilador)}
            className="rounded bg-background border-input border focus:ring-ring"
          />
          <label className="text-sm font-medium">Almacenamiento con ventilador</label>
        </div>
        {ventilador && (
          <div className="flex gap-2">
            <input
              type="number"
              min="0"
              max="24"
              placeholder="H"
              value={fanH}
              onChange={(e) => setFanH(e.target.value)}
              className="w-12 rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <input
              type="number"
              min="0"
              max="59"
              placeholder="M"
              value={fanM}
              onChange={(e) => setFanM(e.target.value)}
              className="w-12 rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <span className="text-xs text-muted-foreground">horas/día</span>
          </div>
        )}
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
          {submitting ? "Guardando…" : "Guardar uso"}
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
