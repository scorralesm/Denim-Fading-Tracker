"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, Droplets, Scissors } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useCareEvents } from "@/hooks/use-care-events";
import { PhotoPicker } from "@/components/shared/photo-picker";
import type { StoredPhoto } from "@/lib/photos";

export type CareMethod =
  | "lavadora"
  | "tina"
  | "soaking"
  | "trapo_humedo"
  | "trapo_seco"
  | "cepillado"
  | "reparacion"
  | "modificacion";

interface CareEventFormProps {
  garmentId: string;
  accumulatedDays?: number;
  initialMethod?: CareMethod;
  onSave?: () => void;
  onCancel?: () => void;
}

export const CARE_METODOS: { value: CareMethod; label: string; desc: string }[] = [
  { value: "soaking", label: "Soaking / Remojo", desc: "Inmersión sin agitación fuerte" },
  { value: "tina", label: "Tina a mano", desc: "Lavado suave del revés" },
  { value: "lavadora", label: "Lavadora delicado", desc: "Ciclo suave sin secadora" },
  { value: "cepillado", label: "Cepillado en seco", desc: "Crin de caballo contra polvo" },
  { value: "trapo_humedo", label: "Trapo húmedo", desc: "Limpieza puntual localizada" },
  { value: "trapo_seco", label: "Trapo seco", desc: "Mantenimiento superficial" },
  {
    value: "reparacion",
    label: "🪡 Reparación / Zurcido",
    desc: "Darning, entrepierna, sashiko, herrajes",
  },
  {
    value: "modificacion",
    label: "✂️ Modificación / Sastrería",
    desc: "Tapering, ruedo/basta, cintura, custom",
  },
];

export const REPAIR_INTERVENTIONS = [
  "Zurcido de entrepierna (Crotch blowout / Darning)",
  "Parche o zurcido de rodilla",
  "Ruedo / Basta deshilachada (Chainstitch hem repair)",
  "Forro de bolsillo roto (Pocket bag repair)",
  "Botón / Remache de cobre / Herraje",
  "Refuerzo Sashiko / Boro artesanal",
  "Costura abierta / Presilla (Bartack)",
  "Otra reparación",
];

export const MOD_INTERVENTIONS = [
  "Ruedo / Hemming (Chainstitch / Union Special)",
  "Tapering de pierna (Ajuste de corte / bota)",
  "Ajuste de cintura o tiro",
  "Cambio de botones / Herrajes custom",
  "Refuerzo preventivo de entrepierna (Gusset / Forro)",
  "Bolsillos / Detalles de sastrería bespoke",
  "Teñido / Overdye / Encerado artesanal",
  "Otra modificación",
];

export function CareEventForm({
  garmentId,
  accumulatedDays = 0,
  initialMethod = "soaking",
  onSave,
  onCancel,
}: CareEventFormProps) {
  const { user } = useAuth();
  const { createCareEvent } = useCareEvents(garmentId);

  const [fecha, setFecha] = useState(new Date().toISOString().slice(0, 10));
  const [metodo, setMetodo] = useState<CareMethod>(initialMethod);
  const [centrifugado, setCentrifugado] = useState(false);
  const [vinagre, setVinagre] = useState(false);
  const [aditivo, setAditivo] = useState("");
  const [tipoIntervencion, setTipoIntervencion] = useState(REPAIR_INTERVENTIONS[0]);
  const [intervencionCustom, setIntervencionCustom] = useState("");
  const [taller, setTaller] = useState("");
  const [costo, setCosto] = useState("");
  const [observaciones, setObservaciones] = useState("");
  const [photos, setPhotos] = useState<StoredPhoto[]>([]);
  const [error, setError] = useState("");
  const [savedToast, setSavedToast] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setMetodo(initialMethod);
    if (initialMethod === "reparacion") {
      setTipoIntervencion(REPAIR_INTERVENTIONS[0]);
    } else if (initialMethod === "modificacion") {
      setTipoIntervencion(MOD_INTERVENTIONS[0]);
    }
  }, [initialMethod]);

  const handleMethodSelect = (m: CareMethod) => {
    setMetodo(m);
    if (m === "reparacion") {
      setTipoIntervencion(REPAIR_INTERVENTIONS[0]);
    } else if (m === "modificacion") {
      setTipoIntervencion(MOD_INTERVENTIONS[0]);
    }
  };

  const esLavadora = metodo === "lavadora";
  const esHumedo = ["lavadora", "tina", "soaking", "trapo_humedo"].includes(metodo);
  const esIntervencion = metodo === "reparacion" || metodo === "modificacion";
  const interventionOptions =
    metodo === "modificacion" ? MOD_INTERVENTIONS : REPAIR_INTERVENTIONS;
  const isCustomIntervention =
    tipoIntervencion === "Otra reparación" || tipoIntervencion === "Otra modificación";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSavedToast(false);

    if (!garmentId) {
      setError("Selecciona primero una prenda.");
      return;
    }

    const finalIntervencion = esIntervencion
      ? isCustomIntervention
        ? intervencionCustom.trim() || tipoIntervencion
        : tipoIntervencion
      : null;

    setSubmitting(true);
    try {
      const { error: err } = await createCareEvent({
        garment_id: garmentId,
        fecha,
        metodo,
        centrifugado: esLavadora ? centrifugado : false,
        vinagre: esHumedo ? vinagre : false,
        aditivo: esHumedo ? aditivo.trim() || null : null,
        tipo_intervencion: finalIntervencion,
        taller: esIntervencion ? taller.trim() || null : null,
        costo: esIntervencion && costo.trim() !== "" ? Number(costo) : null,
        observaciones: observaciones.trim() || null,
        dias_acumulados: accumulatedDays,
        fotos: photos,
      });
      if (err) throw err;
      setObservaciones("");
      setAditivo("");
      setIntervencionCustom("");
      setTaller("");
      setCosto("");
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
      <div className="border-b border-border pb-4">
        <h2 className="font-serif text-xl font-bold flex items-center gap-2">
          {esIntervencion ? (
            <Scissors className="h-5 w-5 text-copper" />
          ) : (
            <Droplets className="h-5 w-5 text-primary" />
          )}
          {esIntervencion
            ? "Registrar reparación o modificación de sastrería"
            : "Registrar lavado, cuidado o intervención"}
        </h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          Se guarda en un timeline exclusivo para que tus lavados, zurcidos (darning) y modificaciones nunca se pierdan entre las posturas.
        </p>
      </div>

      <div className="space-y-1.5 max-w-xs">
        <label className="block text-sm font-medium">Fecha del evento</label>
        <input
          type="date"
          required
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
          className="input-field"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">
          Tipo de cuidado, reparación o modificación
        </label>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {CARE_METODOS.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => handleMethodSelect(m.value)}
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

      {esIntervencion && (
        <fieldset className="rounded-xl border border-border bg-secondary/25 p-4 space-y-4">
          <legend className="text-xs font-bold uppercase tracking-wider text-muted-foreground px-2">
            {metodo === "reparacion"
              ? "Detalles de Reparación / Zurcido"
              : "Detalles de Modificación / Sastrería"}
          </legend>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="space-y-1.5 sm:col-span-1">
              <label className="block text-sm font-medium">
                {metodo === "reparacion" ? "Tipo de reparación" : "Tipo de modificación"}
              </label>
              <select
                value={tipoIntervencion}
                onChange={(e) => setTipoIntervencion(e.target.value)}
                className="input-field"
              >
                {interventionOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium">
                Sastre / Taller (opcional)
              </label>
              <input
                type="text"
                list="tailors-datalist"
                value={taller}
                onChange={(e) => setTaller(e.target.value)}
                placeholder="Ej. Ronaldgr, Self Edge, Indigo Proof…"
                className="input-field"
              />
              <datalist id="tailors-datalist">
                <option value="Ronaldgr" />
                <option value="Self Edge" />
                <option value="Indigo Proof" />
                <option value="Railcar Fine Goods" />
                <option value="Hecho en casa (DIY)" />
              </datalist>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium">
                Costo aproximado (USD, opcional)
              </label>
              <input
                type="number"
                min="0"
                step="0.5"
                value={costo}
                onChange={(e) => setCosto(e.target.value)}
                placeholder="Ej. 35"
                className="input-field"
              />
            </div>
          </div>

          {isCustomIntervention && (
            <div className="space-y-1.5">
              <label className="block text-sm font-medium">
                Especifica la reparación o modificación personalizada
              </label>
              <input
                type="text"
                required
                value={intervencionCustom}
                onChange={(e) => setIntervencionCustom(e.target.value)}
                placeholder="Ej. Cambio de forro de pretina en lona selvedge, refuerzo de ojal…"
                className="input-field"
              />
            </div>
          )}
        </fieldset>
      )}

      <div className="space-y-1.5">
        <label className="block text-sm font-medium">
          {esIntervencion
            ? "Especificaciones técnicas del trabajo realizado"
            : "Notas de evolución (encogimiento, pérdida de índigo, marcas)"}
        </label>
        <textarea
          value={observaciones}
          onChange={(e) => setObservaciones(e.target.value)}
          rows={3}
          placeholder={
            esIntervencion
              ? "Ej. Zurcido invisible con hilo 100% algodón índigo en entrepierna, o ruedo chainstitch con Union Special 43200G a 31 pulgadas…"
              : "Ej. Agua tibia 40 min del revés. Honeycombs detrás de la rodilla tomaron alto contraste…"
          }
          className="input-field"
        />
      </div>

      <PhotoPicker
        label={
          esIntervencion
            ? "Fotos del antes / después de la reparación o modificación (opcional — sin GPS)"
            : "Fotos después del cuidado / lavado (opcional — sin metadatos GPS)"
        }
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
          Evento registrado correctamente.
        </div>
      )}

      <div className="flex justify-end gap-3 pt-2 border-t border-border">
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-outline">
            Cancelar
          </button>
        )}
        <button type="submit" disabled={submitting} className="btn-primary">
          {submitting
            ? "Guardando…"
            : esIntervencion
            ? "Guardar reparación / modificación"
            : "Guardar cuidado / lavado"}
        </button>
      </div>
    </form>
  );
}
