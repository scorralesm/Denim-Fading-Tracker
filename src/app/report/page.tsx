"use client";

import { Suspense, useState, useEffect } from "react";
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
} from "lucide-react";
import { useGarments } from "@/hooks/use-garments";
import { useWearEvents } from "@/hooks/use-wear-events";
import { useCareEvents } from "@/hooks/use-care-events";
import { WearEventForm, ACTIVIDADES_BASE } from "@/components/garments/wear-event-form";
import { CareEventForm, CARE_METODOS } from "@/components/garments/care-event-form";
import { formatDate } from "@/lib/utils";

function ReportContent() {
  const searchParams = useSearchParams();
  const garmentParam = searchParams.get("garment");

  const { garments, activeGarment, loading: garmentsLoading } = useGarments();
  const availableGarments = garments.filter((g) => g.estado !== "archivado");

  const [selectedGarmentId, setSelectedGarmentId] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"reporte" | "usos" | "cuidados">("reporte");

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
  const dryCares = careEvents.length - waterWashes;

  const daysSinceStart = currentGarment
    ? Math.max(
        1,
        Math.floor(
          (Date.now() - new Date(currentGarment.fecha_inicio).getTime()) /
            (1000 * 60 * 60 * 24)
        )
      )
    : 0;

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
      {/* Header + Garment Selector */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-accent">
            Analítica de Desgaste &amp; Evolución
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold">
            Bitácora Selvedge
          </h1>
        </div>

        {availableGarments.length > 0 && (
          <div className="w-full md:w-80 space-y-1">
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
                  {g.estado === "activo" ? "(Activa)" : g.estado === "archivado" ? "(Archivada)" : ""}
                </option>
              ))}
            </select>
          </div>
        )}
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
            + {dryCares} mantenimientos en seco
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
      <div className="flex flex-wrap gap-2 border-b border-border pb-3">
        <button
          type="button"
          onClick={() => setActiveTab("reporte")}
          className={
            activeTab === "reporte"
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
          onClick={() => setActiveTab("cuidados")}
          className={
            activeTab === "cuidados"
              ? "btn-primary !py-2 !px-4"
              : "btn-outline !py-2 !px-4"
          }
        >
          + Registrar Lavado / Cuidado
        </button>
      </div>

      {activeTab === "usos" && selectedGarmentId && (
        <div className="card-surface p-6 sm:p-8 selvedge-edge pl-7">
          <WearEventForm
            garmentId={selectedGarmentId}
            onSave={() => setActiveTab("reporte")}
            onCancel={() => setActiveTab("reporte")}
          />
        </div>
      )}

      {activeTab === "cuidados" && selectedGarmentId && (
        <div className="card-surface p-6 sm:p-8 selvedge-edge pl-7">
          <CareEventForm
            garmentId={selectedGarmentId}
            accumulatedDays={daysSinceStart}
            onSave={() => setActiveTab("reporte")}
            onCancel={() => setActiveTab("reporte")}
          />
        </div>
      )}

      {/* Dual Timelines (Lesson #10 from Bitácora: never bury washes inside wears) */}
      {activeTab === "reporte" && (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Wear Timeline */}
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
                  return (
                    <div
                      key={ev.id}
                      className="rounded-xl border border-border bg-background p-4 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold">
                            {formatDate(ev.fecha)}
                          </span>
                          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-primary">
                            {hrs}h {mins > 0 ? `${mins}m` : ""}
                          </span>
                          {ev.almacenamiento_modo && (
                            <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground capitalize">
                              {ev.almacenamiento_modo}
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
                      </div>

                      <button
                        type="button"
                        onClick={() => void deleteWearEvent(ev.id)}
                        title="Eliminar postura"
                        className="rounded-lg p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Care / Wash Timeline */}
          <section className="card-surface p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <h2 className="font-serif text-xl font-bold">
                  Historial de Lavados &amp; Cuidado ({careEvents.length})
                </h2>
                <p className="text-xs text-muted-foreground">
                  Timeline independiente de remojos, lavados y cepillados
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("cuidados")}
                className="text-xs font-semibold text-primary hover:underline"
              >
                + Añadir
              </button>
            </div>

            {careEvents.length === 0 ? (
              <p className="text-sm text-muted-foreground py-8 text-center">
                Puro raw intacto: cero lavados registrados todavía.
              </p>
            ) : (
              <div className="space-y-3">
                {careEvents.map((ev) => {
                  const methodLabel =
                    CARE_METODOS.find((m) => m.value === ev.metodo)?.label ??
                    ev.metodo;
                  return (
                    <div
                      key={ev.id}
                      className="rounded-xl border border-border bg-background p-4 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold">
                            {formatDate(ev.fecha)}
                          </span>
                          <span className="rounded-full bg-sky-500/15 border border-sky-500/30 px-2.5 py-0.5 text-xs font-semibold text-sky-800">
                            {methodLabel}
                          </span>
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
                      </div>

                      <button
                        type="button"
                        onClick={() => void deleteCareEvent(ev.id)}
                        title="Eliminar cuidado"
                        className="rounded-lg p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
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
