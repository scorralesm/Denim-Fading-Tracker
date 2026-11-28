/**
 * Standalone HTML report exporter for Denim Fading Tracker (QCI Labs).
 */

import type { Database } from "@/types/database";
import type {
  ActivityStat,
  EvolutionPhotoItem,
  QuarterPace,
  StorageLapse,
  StorageMode,
} from "@/lib/telemetry";

type Garment = Database["public"]["Tables"]["garments"]["Row"];
type WearEvent = Database["public"]["Tables"]["wear_events"]["Row"];
type CareEvent = Database["public"]["Tables"]["care_events"]["Row"];

function esc(str: string | number | null | undefined): string {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function downloadHtmlReport(params: {
  garment: Garment;
  wearEvents: WearEvent[];
  careEvents: CareEvent[];
  totalHours: string;
  daysSinceStart: number;
  activityStats: ActivityStat[];
  activityLabels: Record<string, string>;
  storageTotals: Record<StorageMode, number>;
  lapses: StorageLapse[];
  quarterlyPace: QuarterPace[];
  photos: EvolutionPhotoItem[];
}) {
  const {
    garment,
    wearEvents,
    careEvents,
    totalHours,
    daysSinceStart,
    activityStats,
    activityLabels,
    storageTotals,
    lapses,
    quarterlyPace,
    photos,
  } = params;

  const title = `${garment.marca || garment.tipo} ${garment.modelo || ""}`.trim();
  const cleanName = title.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 40) || "prenda";
  const today = new Date().toISOString().slice(0, 10);

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<title>Reporte ${esc(title)} — Denim Fading Tracker | QCI Labs</title>
<style>
  body { font-family: "Segoe UI", system-ui, sans-serif; background: #faf7f2; color: #0f172a; margin: 0; padding: 32px 20px; line-height: 1.5; }
  .wrap { max-width: 960px; margin: 0 auto; }
  .header { background: #111d38; color: #fff; padding: 28px; border-radius: 14px; margin-bottom: 24px; }
  .kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 24px; }
  .card { background: #fff; border: 1px solid #e4ded4; border-radius: 12px; padding: 18px; margin-bottom: 18px; }
  .kpi b { display: block; font-size: 1.6rem; color: #142444; }
  table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
  th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid #e4ded4; }
  th { color: #5b6478; font-size: 0.78rem; text-transform: uppercase; }
  .photos { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 12px; }
  .photo-card { border: 1px solid #e4ded4; border-radius: 10px; overflow: hidden; background: #fff; }
  .photo-card img { width: 100%; height: 180px; object-fit: cover; display: block; }
  .photo-card span { display: block; padding: 8px; font-size: 0.78rem; color: #5b6478; }
</style>
</head>
<body>
<div class="wrap">
  <div class="header">
    <div style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.1em;color:#e08a5a;font-weight:700;">Denim Fading Tracker · QCI Labs</div>
    <h1 style="margin:6px 0 4px;">${esc(title)}</h1>
    <div style="font-size:0.86rem;color:#cbd5e1;">Inicio: ${esc(garment.fecha_inicio)} · ${garment.gramaje_valor ? esc(garment.gramaje_valor) + esc(garment.gramaje_unidad || "oz") : ""} ${esc(garment.tipo_mezclilla || "")} · Generado: ${today}</div>
  </div>

  <div class="kpis">
    <div class="card kpi"><b>${wearEvents.length}</b><span>Posturas</span></div>
    <div class="card kpi"><b>${esc(totalHours)}h</b><span>Horas totales</span></div>
    <div class="card kpi"><b>${careEvents.length}</b><span>Lavados / Reparaciones</span></div>
    <div class="card kpi"><b>${daysSinceStart}d</b><span>Edad en rotación</span></div>
  </div>

  <div class="card">
    <h3>Historial de Lavados, Reparaciones y Modificaciones (${careEvents.length})</h3>
    <table><thead><tr><th>Fecha</th><th>Método</th><th>Detalle / Intervención</th><th>Taller / Aditivo</th><th>Notas</th></tr></thead><tbody>
      ${careEvents.map((c) => `<tr><td>${esc(c.fecha)}</td><td>${esc(c.metodo)}</td><td>${esc(c.tipo_intervencion || "—")}${c.costo != null ? ` ($${esc(c.costo)})` : ""}</td><td>${esc(c.taller || c.aditivo || "—")}</td><td>${esc(c.observaciones || "—")}</td></tr>`).join("") || "<tr><td colspan='5'>Sin registros</td></tr>"}
    </tbody></table>
  </div>

  <div class="card">
    <h3>Horas por actividad (Eje Y: Actividad · Eje X: Horas)</h3>
    <table><thead><tr><th>Actividad</th><th>Horas</th><th>Posturas</th></tr></thead><tbody>
      ${activityStats.map((s) => `<tr><td>${esc(activityLabels[s.key] || s.key)}</td><td>${s.hours}h</td><td>${s.wears}</td></tr>`).join("") || "<tr><td colspan='3'>Sin registros</td></tr>"}
    </tbody></table>
  </div>

  <div class="card">
    <h3>Ritmo por trimestre (Eje X: Trimestre · Eje Y: Posturas)</h3>
    <table><thead><tr><th>Trimestre</th><th>Posturas</th><th>Horas</th></tr></thead><tbody>
      ${quarterlyPace.map((q) => `<tr><td>${esc(q.label)}</td><td>${q.wears}</td><td>${q.hours}h</td></tr>`).join("") || "<tr><td colspan='3'>Sin registros</td></tr>"}
    </tbody></table>
  </div>

  <div class="card">
    <h3>Almacenamiento (Eje X: Modo · Eje Y: Días)</h3>
    <table><thead><tr><th>Modo</th><th>Días acumulados</th></tr></thead><tbody>
      <tr><td>Guindado / colgado</td><td>${storageTotals.guindado || 0}d</td></tr>
      <tr><td>Doblado 3-Fold</td><td>${storageTotals.doblado || 0}d</td></tr>
      <tr><td>Enrollado</td><td>${storageTotals.enrollado || 0}d</td></tr>
    </tbody></table>
    <h4 style="margin-top:16px;">Lapsos de almacenamiento (${lapses.length})</h4>
    <table><thead><tr><th>Desde</th><th>Hasta</th><th>Modo</th><th>Días</th></tr></thead><tbody>
      ${lapses.map((l) => `<tr><td>${esc(l.from)}</td><td>${esc(l.to)}${l.open ? " (abierto)" : ""}</td><td>${esc(l.mode)}</td><td>${l.days}d</td></tr>`).join("") || "<tr><td colspan='4'>Sin lapsos</td></tr>"}
    </tbody></table>
  </div>

  ${photos.length ? `
    <div class="card">
      <h3>Evolución fotográfica (${photos.length} fotos)</h3>
      <div class="photos">
        ${photos.map((p) => `<div class="photo-card"><img src="${esc(p.url)}" alt="${esc(p.title)}" /><span>${esc(p.title)}</span></div>`).join("")}
      </div>
    </div>
  ` : ""}
</div>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `denim-fading-report-${cleanName}-${today}.html`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
