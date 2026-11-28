"use client";

import { useState, useCallback } from "react";
import { useCareEvents } from "@/hooks/use-care-events";
import { cn } from "@/lib/utils";

interface CareEventFormProps {
  garmentId: string;
  onSave?: () => void;
  onCancel?: () => void;
}

const METODOS = [
  { value: "lavadora", label: "Lavadora" },
  { value: "tina", label: "Tina a mano" },
  { value: "soaking", label: "Soaking / Remojo" },
  { value: "trapo_humedo", label: "Trapo húmedo" },
  { value: "trapo_seco", label: "Trapo seco" },
  { value: "cepillado", label: "Cepillado" },
];

export function CareEventForm({
  garmentId,
  onSave,
  onCancel,
}: CareEventFormProps) {
  const { createCareEvent, loading } = useCareEvents(garmentId);

  const [fecha, setFecha] = useState(new Date().toISOString().slice(0, 10));
  const [metodo, setMetodo] = useState("lavadora");
  const [centrifugado, setCentrifugado] = useState(true);
  const [vinagre, setVinagre] = useState(false);
  const [aditivo, setAditivo] = useState("");
  const [observaciones, setObservaciones] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const { error: err } = await createCareEvent({
        garment_id: garmentId,
        fecha,
        metodo,
        centrifugado,
        vinagre,
        aditivo: aditivo || null,
        observaciones: observaciones || null,
        dias_acumulados: 0, // se calcula en el backend/trigger o se deja 0 para calcular en reporte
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

  const esLavadora = metodo === "lavadora";
  const esHumedo = ["lavadora", "tina", "soaking", "trapo_humedo"].includes(metodo);

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl">
      <h2 className="text-xl font-bold">Cuidado / Lavado</h2>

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

      <div className="space-y-2">
        <label className="block text-sm font-medium">Método</label>
        <select
          required
          value={metodo}
          onChange={(e) => setMetodo(e.target.value)}
          className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          {METODOS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      {esLavadora && (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={centrifugado}
              onChange={() => setCentrifugado(!centrifugado)}
              className="rounded bg-background border-input border focus:ring-ring"
            />
            <label className="text-sm font-medium">Con centrifugado</label>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={vinagre}
              onChange={() => setVinagre(!vinagre)}
              className="rounded bg-background border-input border focus:ring-ring"
            />
            <label className="text-sm font-medium">Vinagre</label>
          </div>
        </div>
      )}

      {esHumedo && (
        <div className="space-y-2">
          <label className="block text-sm font-medium">Aditivo</label>
          <input
            type="text"
            value={aditivo}
            onChange={(e) => setAditivo(e.target.value)}
            placeholder="Ej. otro aditivo (opcional)"
            className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      )}

      <div className="space-y-2">
        <label className="block text-sm font-medium">Observaciones</label>
        <textarea
          value={observaciones}
          onChange={(e) => setObservaciones(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-input bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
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
          {submitting ? "Guardando…" : "Guardar cuidado/lavado"}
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
