"use client";

import { useState } from "react";
import { CheckCircle2, Droplets } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useCareEvents } from "@/hooks/use-care-events";
import { PhotoPicker } from "@/components/shared/photo-picker";
import type { StoredPhoto } from "@/lib/photos";

interface CareEventFormProps {
  garmentId: string;
  accumulatedDays?: number;
  onSave?: () => void;
  onCancel?: () => void;
}

type CareMethod =
  | "lavadora"
  | "tina"
  | "soaking"
  | "trapo_humedo"
  | "trapo_seco"
  | "cepillado";

export const CARE_METODOS: { value: CareMethod; label: string; desc: string }[] = [
  { value: "soaking", label: "Soaking / Remojo", desc: "Inmersión sin agitación fuerte" },
  { value: "tina", label: "Tina a mano", desc: "Lavado suave del revés" },
  { value: "lavadora", label: "Lavadora delicado", desc: "Ciclo suave sin secadora" },
  { value: "cepillado", label: "Cepillado en seco", desc: "Crin de caballo contra polvo" },
  { value: "trapo_humedo", label: "Trapo húmedo", desc: "Limpieza puntual localizada" },
  { value: "trapo_seco", label: "Trapo seco", desc: "Mantenimiento superficial" },
];

export function CareEventForm({
  garmentId,
  accumulatedDays = 0,
  onSave,
  onCancel,
}: CareEventFormProps) {
  const { user } = useAuth();
  const { createCareEvent } = useCareEvents(garmentId);

  const [fecha, setFecha] = useState(new Date().toISOString().slice(0, 10));
  const [metodo, setMetodo] = useState<CareMethod>("soaking");
  const [centrifugado, setCentrifugado] = useState(false);
  const [vinagre, setVinagre] = useState(false);
  const [aditivo, setAditivo] = useState("");
  const [observaciones, setObservaciones] = useState("");
  const [photos, setPhotos] = useState<StoredPhoto[]>([]);
  const [error, setError] = useState("");
  const [savedToast, setSavedToast] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSavedToast(false);

    if (!garmentId) {
      setError("Selecciona primero una prenda.");
      return;
    }

    setSubmitting(true);
    try {
      const { error: err } = await createCareEvent({
        garment_id: garmentId,
        fecha,
        metodo,
        centrifugado: metodo === "lavadora" ? centrifugado : false,
        vinagre,
        aditivo: aditivo.trim() || null,
        observaciones: observaciones.trim() || null,
        dias_acumulados: accumulatedDays,
        fotos: photos,
      });
      if (err) throw err;
      setObservaciones("");
      setAditivo("");
      setPhotos([]);
      setSavedToast(true);
      onSave?.();
    } catch (err: unknown) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  const esLavadora = metodo === "lavadora";
  const esHumedo = ["lavadora", "tina", "soaking", "trapo_humedo"].includes(metodo);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="font-serif text-xl font-bold flex items-center gap-2">
          <Droplets className="h-5 w-5 text-primary" />
          Registrar lavado o mantenimiento
        </h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          Se guarda en un timeline exclusivo para que tus lavados nunca se pierdan entre las posturas.
        </p>
      </div>

      <div className="space-y-1.5 max-w-xs">
        <label className="block text-sm font-medium">Fecha del cuidado</label>
        <input
          type="date"
          required
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
          className="input-field"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">Método utilizado</label>
        <div className="grid sm:grid-cols-3 gap-2.5">
          {CARE_METODOS.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => setMetodo(m.value)}
              className={`rounded-xl border p-3 text-left transition-all ${
                metodo === m.value
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-border bg-background hover:bg-secondary/50"
              }`}
            >
              <span className="block text-sm font-semibold">{m.label}</span>
              <span className="block text-xs text-muted-foreground">{m.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {esHumedo && (
        <div className="grid sm:grid-cols-2 gap-4 items-end">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">
              Jabón / Detergente especial
            </label>
            <input
              type="text"
              value={aditivo}
              onChange={(e) => setAditivo(e.target.value)}
              placeholder="Ej. Woolite Dark, Samurai Soap, Dr. Bronner's…"
              className="input-field"
            />
          </div>

          <div className="flex flex-wrap gap-5 pb-2">
            {esLavadora && (
              <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={centrifugado}
                  onChange={() => setCentrifugado(!centrifugado)}
                  className="h-4 w-4 rounded border-input accent-primary"
                />
                Con centrifugado
              </label>
            )}
            <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={vinagre}
                onChange={() => setVinagre(!vinagre)}
                className="h-4 w-4 rounded border-input accent-primary"
              />
              Fijador con vinagre blanco
            </label>
          </div>
        </div>
      )}

      <div className="space-y-1.5">
        <label className="block text-sm font-medium">
          Notas de evolución (encogimiento, pérdida de índigo, marcas)
        </label>
        <textarea
          value={observaciones}
          onChange={(e) => setObservaciones(e.target.value)}
          rows={3}
          placeholder="Ej. Agua tibia 40 min del revés. Honeycombs detrás de la rodilla tomaron alto contraste…"
          className="input-field"
        />
      </div>

      <PhotoPicker
        label="Fotos después del cuidado / lavado (opcional — sin metadatos GPS)"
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
        <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 px-3.5 py-2 text-xs text-emerald-800 font-medium">
          <CheckCircle2 className="h-4 w-4" />
          Evento de cuidado registrado correctamente.
        </div>
      )}

      <div className="flex justify-end gap-3 pt-2 border-t border-border">
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-outline">
            Cancelar
          </button>
        )}
        <button type="submit" disabled={submitting} className="btn-primary">
          {submitting ? "Guardando…" : "Guardar cuidado / lavado"}
        </button>
      </div>
    </form>
  );
}
