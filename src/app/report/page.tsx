"use client";

import { Suspense, useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Clock,
  Droplets,
  Calendar,
  Flame,
  Trash2,
  Wind,
  Plus,
  FileText,
  Download,
} from "lucide-react";
import { useGarments } from "@/hooks/use-garments";
import { useWearEvents } from "@/hooks/use-wear-events";
import { useCareEvents } from "@/hooks/use-care-events";
import { WearEventForm, ACTIVIDADES_BASE } from "@/components/garments/wear-event-form";
import { CareEventForm, CARE_METODOS, type CareMethod } from "@/components/garments/care-event-form";
import { TelemetryCharts } from "@/components/report/telemetry-charts";
import { FadeEvolutionGallery } from "@/components/report/fade-evolution-gallery";
import {
  computeActivityStats,
  computeQuarterlyPace,
  computeStorageLapses,
  collectEvolutionPhotos,
} from "@/lib/telemetry";
import { downloadHtmlReport } from "@/lib/export-report";
import { formatDate } from "@/lib/utils";

const ACTIVITY_LABEL_MAP: Record<string, string> = Object.fromEntries(
  ACTIVIDADES_BASE.map((a) => [a.value, a.label])
);

const STORAGE_LABEL_MAP: Record<string, string> = {
  guindado: "Guindado / colgado",
  doblado: "Doblado 3-Fold",
  enrollado: "Enrollado",
};

function ReportContent() {
  const searchParams = useSearchParams();
  const garmentParam = searchParams.get("garment");

  const { garments, activeGarment, loading: garmentsLoading } = useGarments();
  const availableGarments = garments.filter((g) => g.estado !== "archivado");

  const [selectedGarmentId, setSelectedGarmentId] = useState<string>("");
  const [activeTab, setActiveTab] = useState<
    "graficos" | "timelines" | "usos" | "cuidados"
  >("graficos");
  const [careInitialMethod, setCareInitialMethod] = useState<CareMethod>("soaking");

  useEffect(() => {
    if (garmentParam && garments.some((g) => g.id === garmentParam)) {
      setSelectedGarmentId(garmentParam);
    } else if (!selectedGarmentId && activeGarment) {
      setSelectedGarmentId(activeGarment.id);
    } else if (!selectedGarmentId && garments[0]) {
      setSelectedGarmentId(garments[0].id);
    }
  }, [garmentParam, activeGarment, garments, selectedGarmentId]);

  const currentGarment = garments.find((g) => g.id === selectedGarmentId);
  const { events: wearEvents, deleteWearEvent } = useWearEvents(selectedGarmentId || null);
  const { events: careEvents, deleteCareEvent } = useCareEvents(selectedGarmentId || null);

  const totalWears = wearEvents.length;
  const totalMinutes = wearEvents.reduce((sum, ev) => sum + (ev.duracion_min || 0), 0);
  const totalHours = (totalMinutes / 60).toFixed(1);
  const waterWashes = careEvents.filter((c) =>
    ["lavadora", "tina", "soaking"].includes(c.metodo)
  ).length;
  const repairsAndMods = careEvents.filter((c) =>
    ["reparacion", "modificacion"].includes(c.metodo)
  ).length;
  const dryCares = careEvents.length - waterWashes - repairsAndMods;

  const daysSinceStart = currentGarment
    ? Math.max(
        1,
        Math.floor(
          (Date.now() - new Date(currentGarment.fecha_inicio).getTime()) /
            (1000 * 60 * 60 * 24)
        )
      )
    : 0;

  const todayIso = new Date().toISOString().slice(0, 10);

  const activityStats = useMemo(
    () => computeActivityStats(wearEvents),
    [wearEvents]
  );

  const quarterlyPace = useMemo(
    () => computeQuarterlyPace(wearEvents),
    [wearEvents]
  );

  const storageTelemetry = useMemo(
    () => computeStorageLapses(wearEvents, careEvents, todayIso),
    [wearEvents, careEvents, todayIso]
  );

  const evolutionPhotos = useMemo(
    () => collectEvolutionPhotos(currentGarment, wearEvents, careEvents),
    [currentGarment, wearEvents, careEvents]
  );

  if (!garmentsLoading && garments.length === 0) {
    return (
      <div className="card-surface p-12 text-center space-y-4">
        <h2 className="font-serif text-2xl font-bold">
          Primero registra una prenda en tu armario
        </h2>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Para llevar bitácora de posturas, horas de fricción y lavados necesitas al menos una prenda creada.
        </p>
        <Link href="/garments" className="btn-copper">
          <Plus className="h-4 w-4" />
          Ir a Mis Prendas
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header + Garment Selector + Export */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-accent">
            Analítica de Desgaste &amp; Evolución
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold">
            Bitácora Selvedge &amp; Reportería
          </h1>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3">
          {availableGarments.length > 0 && (
            <div className="w-full sm:w-72 space-y-1">
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Prenda seleccionada
              </label>
              <select
                value={selectedGarmentId}
                onChange={(e) => setSelectedGarmentId(e.target.value)}
                className="input-field font-medium"
              >
                {garments.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.marca || g.tipo} {g.modelo ? `· ${g.modelo}` : ""}{" "}
                    {g.estado === "activo"
                      ? "(Activa)"
                      : g.estado === "archivado"
                      ? "(Archivada)"
                      : ""}
                  </option>
                ))}
              </select>
            </div>
          )}

          {currentGarment && (
            <div className="flex items-center gap-2 no-print">
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-outline !py-2.5 !px-3.5 !text-xs"
              >
                <FileText className="h-4 w-4 text-primary" />
                Exportar PDF
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadHtmlReport({
                    garment: currentGarment,
                    wearEvents,
                    careEvents,
                    totalHours,
                    daysSinceStart,
                    activityStats,
                    activityLabels: ACTIVITY_LABEL_MAP,
                    storageTotals: storageTelemetry.totalsByMode,
                    lapses: storageTelemetry.lapses,
                    quarterlyPace,
                    photos: evolutionPhotos,
                  })
                }
                className="btn-primary !py-2.5 !px-3.5 !text-xs"
              >
                <Download className="h-4 w-4" />
                Exportar HTML
              </button>
            </div>
          )}
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-surface p-5 selvedge-edge pl-6">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-semibold uppercase tracking-wider">Posturas</span>
            <Flame className="h-4 w-4 text-copper" />
          </div>
          <p className="font-serif text-3xl font-bold mt-2">{totalWears}</p>
          <p className="text-xs text-muted-foreground mt-1">
            Jornadas registradas
          </p>
        </div>

        <div className="card-surface p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-semibold uppercase tracking-wider">Horas de uso</span>
            <Clock className="h-4 w-4 text-primary" />
          </div>
          <p className="font-serif text-3xl font-bold mt-2">{totalHours}h</p>
          <p className="text-xs text-muted-foreground mt-1">
            Promedio {totalWears ? (totalMinutes / 60 / totalWears).toFixed(1) : "0"}h / postura
          </p>
        </div>

        <div className="card-surface p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-semibold uppercase tracking-wider">Lavados / Soaks</span>
            <Droplets className="h-4 w-4 text-sky-600" />
          </div>
          <p className="font-serif text-3xl font-bold mt-2">{waterWashes}</p>
          <p className="text-xs text-muted-foreground mt-1">
            + {dryCares} en seco · {repairsAndMods} reparaciones/mods
          </p>
        </div>

        <div className="card-surface p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-semibold uppercase tracking-wider">Edad en rotación</span>
            <Calendar className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="font-serif text-3xl font-bold mt-2">{daysSinceStart}d</p>
          <p className="text-xs text-muted-foreground mt-1">
            {currentGarment ? `Inicio ${formatDate(currentGarment.fecha_inicio)}` : "—"}
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-border pb-3 no-print">
        <button
          type="button"
          onClick={() => setActiveTab("graficos")}
          className={
            activeTab === "graficos"
              ? "btn-primary !py-2 !px-4"
              : "btn-outline !py-2 !px-4"
          }
        >
          Gráficos &amp; Evolución ({evolutionPhotos.length} fotos)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("timelines")}
          className={
            activeTab === "timelines"
              ? "btn-primary !py-2 !px-4"
              : "btn-outline !py-2 !px-4"
          }
        >
          Timelines separados ({wearEvents.length + careEvents.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("usos")}
          className={
            activeTab === "usos"
              ? "btn-copper !py-2 !px-4"
              : "btn-outline !py-2 !px-4"
          }
        >
          + Registrar Postura
        </button>
        <button
          type="button"
          onClick={() => {
            setCareInitialMethod("soaking");
            setActiveTab("cuidados");
          }}
          className={
            activeTab === "cuidados" && careInitialMethod !== "reparacion" && careInitialMethod !== "modificacion"
              ? "btn-primary !py-2 !px-4"
              : "btn-outline !py-2 !px-4"
          }
        >
          + Registrar Lavado / Cuidado
        </button>
        <button
          type="button"
          onClick={() => {
            setCareInitialMethod("reparacion");
            setActiveTab("cuidados");
          }}
          className={
            activeTab === "cuidados" && (careInitialMethod === "reparacion" || careInitialMethod === "modificacion")
              ? "btn-copper !py-2 !px-4"
              : "btn-outline !py-2 !px-4"
          }
        >
          🪡 + Reparación / Modificación
        </button>
      </div>

      {activeTab === "usos" && selectedGarmentId && (
        <div className="card-surface p-6 sm:p-8 selvedge-edge pl-7">
          <WearEventForm
            garmentId={selectedGarmentId}
            onSave={() => setActiveTab("graficos")}
            onCancel={() => setActiveTab("graficos")}
          />
        </div>
      )}

      {activeTab === "cuidados" && selectedGarmentId && (
        <div className="card-surface p-6 sm:p-8 selvedge-edge pl-7">
          <CareEventForm
            garmentId={selectedGarmentId}
            accumulatedDays={daysSinceStart}
            initialMethod={careInitialMethod}
            onSave={() => setActiveTab("graficos")}
            onCancel={() => setActiveTab("graficos")}
          />
        </div>
      )}

      {activeTab === "graficos" && (
        <div className="space-y-8">
          <TelemetryCharts
            activityStats={activityStats}
            activityLabelMap={ACTIVITY_LABEL_MAP}
            storageTotals={storageTelemetry.totalsByMode}
            quarterlyPace={quarterlyPace}
            fanDays={storageTelemetry.fanDays}
            fanTotalMin={storageTelemetry.fanTotalMin}
          />

          <FadeEvolutionGallery photos={evolutionPhotos} />

          {/* Storage Lapses & Activity Table */}
          <div className="grid lg:grid-cols-2 gap-6">
            <section className="card-surface p-6 space-y-4">
              <h3 className="font-serif text-xl font-bold">
                Desglose por actividad
              </h3>
              {activityStats.length === 0 ? (
                <p className="text-sm text-muted-foreground">Sin actividades registradas.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border text-xs uppercase text-muted-foreground">
                        <th className="py-2 text-left">Actividad</th>
                        <th className="py-2 text-right">Horas</th>
                        <th className="py-2 text-right">Posturas</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activityStats.map((s) => (
                        <tr key={s.key} className="border-b border-border/60">
                          <td className="py-2.5 font-medium">
                            {ACTIVITY_LABEL_MAP[s.key] || s.key}
                          </td>
                          <td className="py-2.5 text-right font-mono">{s.hours}h</td>
                          <td className="py-2.5 text-right font-mono">{s.wears}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section className="card-surface p-6 space-y-4">
              <h3 className="font-serif text-xl font-bold">
                Lapsos de almacenamiento ({storageTelemetry.lapses.length})
              </h3>
              {storageTelemetry.lapses.length === 0 ? (
                <p className="text-sm text-muted-foreground">Sin lapsos calculados aún.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border text-xs uppercase text-muted-foreground">
                        <th className="py-2 text-left">Desde</th>
                        <th className="py-2 text-left">Hasta</th>
                        <th className="py-2 text-left">Modo</th>
                        <th className="py-2 text-right">Días</th>
                      </tr>
                    </thead>
                    <tbody>
                      {storageTelemetry.lapses.map((l, idx) => (
                        <tr key={idx} className="border-b border-border/60">
                          <td className="py-2 text-xs">{formatDate(l.from)}</td>
                          <td className="py-2 text-xs">
                            {formatDate(l.to)}
                            {l.open && (
                              <span className="ml-1 text-[10px] font-semibold text-emerald-700">
                                (abierto)
                              </span>
                            )}
                          </td>
                          <td className="py-2 text-xs">
                            {STORAGE_LABEL_MAP[l.mode] || l.mode}
                          </td>
                          <td className="py-2 text-right font-mono font-semibold">
                            {l.days}d
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        </div>
      )}

      {/* Dual Timelines */}
      {activeTab === "timelines" && (
        <div className="grid lg:grid-cols-2 gap-6">
          <section className="card-surface p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <h2 className="font-serif text-xl font-bold">
                  Historial de Posturas ({wearEvents.length})
                </h2>
                <p className="text-xs text-muted-foreground">
                  Sesiones de uso, actividades y modo de reposo
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("usos")}
                className="text-xs font-semibold text-accent hover:underline"
              >
                + Añadir
              </button>
            </div>

            {wearEvents.length === 0 ? (
              <p className="text-sm text-muted-foreground py-8 text-center">
                Aún no hay posturas registradas para esta prenda.
              </p>
            ) : (
              <div className="space-y-3">
                {wearEvents.map((ev) => {
                  const hrs = Math.floor(ev.duracion_min / 60);
                  const mins = ev.duracion_min % 60;
                  const evPhotos = Array.isArray(ev.fotos) ? ev.fotos : [];
                  return (
                    <div
                      key={ev.id}
                      className="rounded-xl border border-border bg-background p-4 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold">
                            {formatDate(ev.fecha)}
                          </span>
                          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-primary">
                            {hrs}h {mins > 0 ? `${mins}m` : ""}
                          </span>
                          {ev.almacenamiento_modo && (
                            <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground">
                              {STORAGE_LABEL_MAP[ev.almacenamiento_modo] || ev.almacenamiento_modo}
                            </span>
                          )}
                          {ev.ventilador && (
                            <span className="inline-flex items-center gap-1 text-[11px] text-sky-700 font-medium">
                              <Wind className="h-3 w-3" />
                              Ventilador
                            </span>
                          )}
                        </div>
                        {Array.isArray(ev.actividades) && ev.actividades.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {ev.actividades.map((act: any, idx: number) => {
                              const label =
                                act.actividad === "custom"
                                  ? act.actividad_custom || "Personalizada"
                                  : ACTIVIDADES_BASE.find((b) => b.value === act.actividad)
                                      ?.label ?? act.actividad;
                              return (
                                <span
                                  key={idx}
                                  className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded"
                                >
                                  {label} ({act.h}h{act.m ? ` ${act.m}m` : ""})
                                </span>
                              );
                            })}
                          </div>
                        )}
                        {evPhotos.length > 0 && (
                          <div className="flex gap-1.5 pt-1">
                            {evPhotos.map((p: any, i: number) =>
                              p?.url ? (
                                <img
                                  key={p.id || i}
                                  src={p.url}
                                  alt="Postura"
                                  className="h-12 w-12 rounded-md object-cover border border-border"
                                />
                              ) : null
                            )}
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => void deleteWearEvent(ev.id)}
                        title="Eliminar postura"
                        className="rounded-lg p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 no-print"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <section className="card-surface p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <h2 className="font-serif text-xl font-bold">
                  Historial de Lavados, Reparaciones &amp; Mods ({careEvents.length})
                </h2>
                <p className="text-xs text-muted-foreground">
                  Timeline independiente de remojos, lavados, zurcidos y sastrería
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setCareInitialMethod("soaking");
                    setActiveTab("cuidados");
                  }}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  + Lavado
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCareInitialMethod("reparacion");
                    setActiveTab("cuidados");
                  }}
                  className="text-xs font-semibold text-copper hover:underline"
                >
                  + Reparación / Mod
                </button>
              </div>
            </div>

            {careEvents.length === 0 ? (
              <p className="text-sm text-muted-foreground py-8 text-center">
                Puro raw intacto: cero lavados o reparaciones registrados todavía.
              </p>
            ) : (
              <div className="space-y-3">
                {careEvents.map((ev) => {
                  const methodLabel =
                    CARE_METODOS.find((m) => m.value === ev.metodo)?.label ??
                    ev.metodo;
                  const isIntervencion =
                    ev.metodo === "reparacion" || ev.metodo === "modificacion";
                  const evPhotos = Array.isArray(ev.fotos) ? ev.fotos : [];
                  return (
                    <div
                      key={ev.id}
                      className="rounded-xl border border-border bg-background p-4 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold">
                            {formatDate(ev.fecha)}
                          </span>
                          <span
                            className={
                              isIntervencion
                                ? "rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-xs font-semibold text-amber-800"
                                : "rounded-full bg-sky-500/15 border border-sky-500/30 px-2.5 py-0.5 text-xs font-semibold text-sky-800"
                            }
                          >
                            {methodLabel}
                          </span>
                          {ev.tipo_intervencion && (
                            <span className="text-xs font-medium text-foreground">
                              · {ev.tipo_intervencion}
                            </span>
                          )}
                          {ev.taller && (
                            <span className="text-xs text-muted-foreground">
                              · Taller: {ev.taller}
                            </span>
                          )}
                          {ev.costo != null && (
                            <span className="text-xs font-mono text-emerald-700 font-semibold">
                              · ${ev.costo}
                            </span>
                          )}
                          {ev.aditivo && (
                            <span className="text-xs text-muted-foreground">
                              · {ev.aditivo}
                            </span>
                          )}
                        </div>
                        {ev.observaciones && (
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {ev.observaciones}
                          </p>
                        )}
                        {evPhotos.length > 0 && (
                          <div className="flex gap-1.5 pt-1">
                            {evPhotos.map((p: any, i: number) =>
                              p?.url ? (
                                <img
                                  key={p.id || i}
                                  src={p.url}
                                  alt="Lavado"
                                  className="h-12 w-12 rounded-md object-cover border border-border"
                                />
                              ) : null
                            )}
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => void deleteCareEvent(ev.id)}
                        title="Eliminar cuidado"
                        className="rounded-lg p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 no-print"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

export default function ReportPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <Suspense fallback={<div className="card-surface p-8 animate-pulse h-64" />}>
        <ReportContent />
      </Suspense>
    </main>
  );
}
