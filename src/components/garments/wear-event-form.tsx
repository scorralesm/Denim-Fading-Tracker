"use client";

import { useState, useCallback } from "react";
import { Plus, Trash2, Wind, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useWearEvents } from "@/hooks/use-wear-events";
import { PhotoPicker } from "@/components/shared/photo-picker";
import type { StoredPhoto } from "@/lib/photos";

interface WearEventFormProps {
  garmentId: string;
  onSave?: () => void;
  onCancel?: () => void;
}

export const ACTIVIDADES_BASE = [
  { value: "office", label: "Oficina / Escritorio" },
  { value: "walk", label: "Caminata urbana" },
  { value: "biking", label: "Bicicleta / Commute" },
  { value: "moto", label: "Motocicleta" },
  { value: "hike", label: "Senderismo / Montaña" },
  { value: "conduciendo", label: "Conduciendo vehículo" },
  { value: "carpinteria", label: "Taller / Carpintería" },
  { value: "mecanico", label: "Mecánica" },
  { value: "jardin", label: "Jardín / Tareas pesadas" },
  { value: "skate", label: "Skateboarding" },
  { value: "custom", label: "Otra actividad…" },
];

type AlmacenamientoModo = "guindado" | "doblado" | "enrollado";

const ALMACENAMIENTO_OPTIONS: { value: AlmacenamientoModo; label: string }[] = [
  { value: "guindado", label: "Guindado / colgado" },
  { value: "doblado", label: "Doblado 3-Fold" },
  { value: "enrollado", label: "Enrollado" },
];

export function WearEventForm({
  garmentId,
  onSave,
  onCancel,
}: WearEventFormProps) {
  const { user } = useAuth();
  const { createWearEvent } = useWearEvents(garmentId);

  const [actividades, setActividades] = useState<
    {
      id: string;
      actividad: string;
      actividadCustom: string;
      h: string;
      m: string;
    }[]
  >([
    {
      id: "act-initial",
      actividad: "office",
      actividadCustom: "",
      h: "8",
      m: "30",
    },
  ]);
  const [almacenamiento, setAlmacenamiento] = useState<AlmacenamientoModo>("guindado");
  const [ventilador, setVentilador] = useState(false);
  const [fanH, setFanH] = useState("2");
  const [fanM, setFanM] = useState("0");
  const [fecha, setFecha] = useState(new Date().toISOString().slice(0, 10));
  const [photos, setPhotos] = useState<StoredPhoto[]>([]);
  const [error, setError] = useState("");
  const [savedToast, setSavedToast] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const totalMin = actividades.reduce(
    (acc, a) => acc + Number(a.h || 0) * 60 + Number(a.m || 0),
    0
  );

  const addActividad = useCallback(() => {
    setActividades((prev) => [
      ...prev,
      {
        id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        actividad: "walk",
        actividadCustom: "",
        h: "1",
        m: "0",
      },
    ]);
  }, []);

  const removeActividad = useCallback(
    (id: string) => {
      if (actividades.length <= 1) return;
      setActividades((prev) => prev.filter((a) => a.id !== id));
    },
    [actividades.length]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSavedToast(false);

    if (!garmentId) {
      setError("Selecciona primero una prenda activa.");
      return;
    }
    if (totalMin <= 0) {
      setError("La duración total de la postura debe ser mayor a 0 minutos.");
      return;
    }

    setSubmitting(true);
    try {
      const { error: err } = await createWearEvent({
        garment_id: garmentId,
        fecha,
        duracion_min: totalMin,
        actividades: actividades.map((a) => ({
          actividad: a.actividad,
          actividad_custom: a.actividadCustom,
          h: Number(a.h || 0),
          m: Number(a.m || 0),
        })),
        almacenamiento_modo: almacenamiento,
        ventilador,
        ventilador_horas_dia: ventilador
          ? Number(fanH || 0) * 60 + Number(fanM || 0)
          : 0,
        fotos: photos,
      });

      if (err) throw err;
      setPhotos([]);
      setSavedToast(true);
      onSave?.();
    } catch (err: unknown) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div>
          <h2 className="font-serif text-xl font-bold">Registrar postura del día</h2>
          <p className="text-xs text-muted-foreground">
            Suma las actividades realizadas y cómo reposó la prenda al quitártela.
          </p>
        </div>
        <div className="rounded-xl bg-primary/10 border border-primary/20 px-4 py-2 text-right">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-primary">
            Tiempo total
          </span>
          <span className="font-mono text-lg font-bold text-primary">
            {Math.floor(totalMin / 60)}h {String(totalMin % 60).padStart(2, "0")}m
          </span>
        </div>
      </div>

      <div className="space-y-1.5 max-w-xs">
        <label className="block text-sm font-medium">Fecha de postura</label>
        <input
          type="date"
          required
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
          className="input-field"
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium">Desglose de actividades</label>
          <button
            type="button"
            onClick={addActividad}
            className="inline-flex items-center gap-1 rounded-lg bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground hover:bg-secondary/80"
          >
            <Plus className="h-3.5 w-3.5" />
            Añadir tramo
          </button>
        </div>

        <div className="space-y-2.5">
          {actividades.map((a) => (
            <div
              key={a.id}
              className="rounded-xl border border-border bg-secondary/20 p-3.5 flex flex-col sm:flex-row sm:items-center gap-3"
            >
              <div className="flex-1 flex flex-col sm:flex-row gap-2">
                <select
                  value={a.actividad}
                  onChange={(e) =>
                    setActividades((prev) =>
                      prev.map((x) =>
                        x.id === a.id
                          ? {
                              ...x,
                              actividad: e.target.value,
                              actividadCustom:
                                e.target.value === "custom" ? x.actividadCustom : "",
                            }
                          : x
                      )
                    )
                  }
                  className="input-field flex-1"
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
                    required
                    value={a.actividadCustom}
                    placeholder="Especificar actividad…"
                    onChange={(e) =>
                      setActividades((prev) =>
                        prev.map((x) =>
                          x.id === a.id
                            ? { ...x, actividadCustom: e.target.value }
                            : x
                        )
                      )
                    }
                    className="input-field sm:w-48"
                  />
                )}
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    min="0"
                    max="24"
                    value={a.h}
                    onChange={(e) =>
                      setActividades((prev) =>
                        prev.map((x) =>
                          x.id === a.id ? { ...x, h: e.target.value } : x
                        )
                      )
                    }
                    className="input-field !w-16 text-center font-mono"
                  />
                  <span className="text-xs text-muted-foreground">h</span>
                </div>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    min="0"
                    max="59"
                    value={a.m}
                    onChange={(e) =>
                      setActividades((prev) =>
                        prev.map((x) =>
                          x.id === a.id ? { ...x, m: e.target.value } : x
                        )
                      )
                    }
                    className="input-field !w-16 text-center font-mono"
                  />
                  <span className="text-xs text-muted-foreground">m</span>
                </div>

                {actividades.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeActividad(a.id)}
                    title="Quitar actividad"
                    className="rounded-lg p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Almacenamiento post-uso */}
      <div className="space-y-2">
        <label className="block text-sm font-medium">
          Reposo al terminar la postura
        </label>
        <div className="grid sm:grid-cols-3 gap-2.5">
          {ALMACENAMIENTO_OPTIONS.map((o) => (
            <button
              key={o.value}
              type="button"
              onClick={() => setAlmacenamiento(o.value)}
              className={`rounded-xl border p-3 text-left transition-all ${
                almacenamiento === o.value
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-border bg-background hover:bg-secondary/50"
              }`}
            >
              <span className="block text-sm font-semibold">{o.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-secondary/20 p-4 space-y-3">
        <label className="inline-flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={ventilador}
            onChange={() => setVentilador(!ventilador)}
            className="h-4 w-4 rounded border-input accent-primary"
          />
          <Wind className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium">
            Aireación asistida con ventilador
          </span>
        </label>

        {ventilador && (
          <div className="flex items-center gap-3 pl-6">
            <input
              type="number"
              min="0"
              max="24"
              value={fanH}
              onChange={(e) => setFanH(e.target.value)}
              className="input-field !w-16 text-center font-mono"
            />
            <span className="text-xs text-muted-foreground">horas</span>
            <input
              type="number"
              min="0"
              max="59"
              value={fanM}
              onChange={(e) => setFanM(e.target.value)}
              className="input-field !w-16 text-center font-mono"
            />
            <span className="text-xs text-muted-foreground">minutos</span>
          </div>
        )}
      </div>

      <PhotoPicker
        label="Fotos del desgaste / postura (opcional — sin metadatos GPS)"
        userId={user?.id ?? "dev-user-001"}
        garmentId={garmentId}
        takenAt={fecha}
        photos={photos}
        onChange={setPhotos}
      />

      {error && (
        <p className="rounded-lg bg-destructive/10 border border-destructive/20 px-3 py-2 text-xs text-destructive">
          {error}
        </p>
      )}

      {savedToast && (
        <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 px-3.5 py-2 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4" />
          Postura guardada en la bitácora de esta prenda.
        </div>
      )}

      <div className="flex justify-end gap-3 pt-2 border-t border-border">
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-outline">
            Cancelar
          </button>
        )}
        <button type="submit" disabled={submitting} className="btn-copper">
          {submitting ? "Guardando postura…" : "Guardar postura"}
        </button>
      </div>
    </form>
  );
}
