/**
 * Telemetry calculations for garment wears, storage lapses, activity breakdown,
 * quarterly pace, and chronological fade photo timeline.
 */

import type { Database } from "@/types/database";
import type { StoredPhoto } from "@/lib/photos";

type Garment = Database["public"]["Tables"]["garments"]["Row"];
type WearEvent = Database["public"]["Tables"]["wear_events"]["Row"];
type CareEvent = Database["public"]["Tables"]["care_events"]["Row"];

export type StorageMode = "guindado" | "doblado" | "enrollado";

export interface StorageLapse {
  from: string;
  to: string;
  mode: StorageMode;
  days: number;
  open: boolean;
  fanDailyMin: number;
  fanTotalMin: number;
}

export interface ActivityStat {
  key: string;
  minutes: number;
  hours: number;
  wears: number;
}

export interface QuarterPace {
  quarterKey: string;
  label: string;
  wears: number;
  hours: number;
}

export interface EvolutionPhotoItem extends StoredPhoto {
  kind: "ficha" | "uso" | "lavado";
  date: string;
  title: string;
}

export function daysBetweenIso(fromIso: string, toIso: string): number {
  const start = new Date(fromIso).getTime();
  const end = new Date(toIso).getTime();
  if (Number.isNaN(start) || Number.isNaN(end)) return 0;
  return Math.max(0, Math.floor((end - start) / 86400000));
}

export function computeStorageLapses(
  wearEvents: WearEvent[],
  careEvents: CareEvent[],
  todayIso: string
): {
  lapses: StorageLapse[];
  totalsByMode: Record<StorageMode, number>;
  fanDays: number;
  fanTotalMin: number;
} {
  type TimelinePoint = {
    date: string;
    mode: StorageMode;
    fanDailyMin: number;
    createdAt: string;
  };

  const points: TimelinePoint[] = [];

  for (const w of wearEvents) {
    if (!w.fecha) continue;
    points.push({
      date: w.fecha,
      mode: (w.almacenamiento_modo as StorageMode) || "guindado",
      fanDailyMin: w.ventilador ? w.ventilador_horas_dia || 60 : 0,
      createdAt: w.created_at || "",
    });
  }

  for (const c of careEvents) {
    if (!c.fecha) continue;
    points.push({
      date: c.fecha,
      mode: "guindado",
      fanDailyMin: 0,
      createdAt: c.created_at || "",
    });
  }

  points.sort((a, b) =>
    a.date !== b.date
      ? a.date < b.date
        ? -1
        : 1
      : a.createdAt.localeCompare(b.createdAt)
  );

  const lapses: StorageLapse[] = [];
  const totalsByMode: Record<StorageMode, number> = {
    guindado: 0,
    doblado: 0,
    enrollado: 0,
  };
  let fanDays = 0;
  let fanTotalMin = 0;

  for (let i = 0; i < points.length; i++) {
    const curr = points[i];
    const open = i + 1 >= points.length;
    const to = open ? todayIso : points[i + 1].date;
    const days = daysBetweenIso(curr.date, to);
    if (days === 0 && !open) continue;

    const lapseFanTotal = days * curr.fanDailyMin;
    lapses.push({
      from: curr.date,
      to,
      mode: curr.mode,
      days,
      open,
      fanDailyMin: curr.fanDailyMin,
      fanTotalMin: lapseFanTotal,
    });

    totalsByMode[curr.mode] = (totalsByMode[curr.mode] || 0) + days;
    if (curr.fanDailyMin > 0) {
      fanDays += days;
      fanTotalMin += lapseFanTotal;
    }
  }

  return { lapses, totalsByMode, fanDays, fanTotalMin };
}

export function computeActivityStats(wearEvents: WearEvent[]): ActivityStat[] {
  const map = new Map<string, { minutes: number; wears: number }>();

  for (const ev of wearEvents) {
    const acts = Array.isArray(ev.actividades) ? ev.actividades : [];
    if (acts.length > 0) {
      for (const a of acts) {
        const key =
          a.actividad === "custom" && a.actividad_custom
            ? a.actividad_custom
            : a.actividad || "office";
        const mins = Number(a.h || 0) * 60 + Number(a.m || 0);
        const prev = map.get(key) || { minutes: 0, wears: 0 };
        map.set(key, { minutes: prev.minutes + mins, wears: prev.wears + 1 });
      }
    } else {
      const prev = map.get("office") || { minutes: 0, wears: 0 };
      map.set("office", {
        minutes: prev.minutes + (ev.duracion_min || 0),
        wears: prev.wears + 1,
      });
    }
  }

  return Array.from(map.entries())
    .map(([key, v]) => ({
      key,
      minutes: v.minutes,
      hours: Number((v.minutes / 60).toFixed(1)),
      wears: v.wears,
    }))
    .filter((x) => x.minutes > 0)
    .sort((a, b) => b.minutes - a.minutes);
}

export function computeQuarterlyPace(wearEvents: WearEvent[]): QuarterPace[] {
  const map = new Map<string, { wears: number; minutes: number }>();

  for (const ev of wearEvents) {
    if (!ev.fecha || ev.fecha.length < 7) continue;
    const year = ev.fecha.slice(0, 4);
    const month = parseInt(ev.fecha.slice(5, 7), 10) || 1;
    const q = Math.ceil(month / 3);
    const key = `${year}-T${q}`;
    const prev = map.get(key) || { wears: 0, minutes: 0 };
    map.set(key, {
      wears: prev.wears + 1,
      minutes: prev.minutes + (ev.duracion_min || 0),
    });
  }

  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([quarterKey, val]) => ({
      quarterKey,
      label: quarterKey,
      wears: val.wears,
      hours: Number((val.minutes / 60).toFixed(1)),
    }));
}

export function collectEvolutionPhotos(
  garment: Garment | undefined,
  wearEvents: WearEvent[],
  careEvents: CareEvent[]
): EvolutionPhotoItem[] {
  if (!garment) return [];
  const items: EvolutionPhotoItem[] = [];

  if (garment.foto_portada_url) {
    items.push({
      id: `cover-${garment.id}`,
      url: garment.foto_portada_url,
      takenAt: garment.fecha_inicio,
      kind: "ficha",
      date: garment.fecha_inicio,
      title: "Foto inicial (Día 1)",
    });
  }

  const combined = [
    ...wearEvents.map((w) => ({
      kind: "uso" as const,
      date: w.fecha,
      title: `Postura (${w.fecha})`,
      fotos: Array.isArray(w.fotos) ? w.fotos : [],
    })),
    ...careEvents.map((c) => ({
      kind: "lavado" as const,
      date: c.fecha,
      title: `Cuidado: ${c.metodo} (${c.fecha})`,
      fotos: Array.isArray(c.fotos) ? c.fotos : [],
    })),
  ].sort((a, b) => a.date.localeCompare(b.date));

  for (const ev of combined) {
    for (const raw of ev.fotos) {
      if (!raw) continue;
      const ph: StoredPhoto =
        typeof raw === "string"
          ? { id: `ph-${ev.date}-${items.length}`, url: raw, takenAt: ev.date }
          : (raw as StoredPhoto);
      if (ph.url || ph.storagePath) {
        items.push({
          ...ph,
          kind: ev.kind,
          date: ev.date,
          title: ph.label || ev.title,
        });
      }
    }
  }

  return items;
}
