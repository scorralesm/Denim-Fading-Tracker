"use client";

import { useState, useEffect } from "react";
import { Camera, ChevronLeft, ChevronRight, Download, X, Clock } from "lucide-react";
import { resolvePhotoUrl } from "@/lib/photos";
import type { EvolutionPhotoItem } from "@/lib/telemetry";
import { formatDate } from "@/lib/utils";

interface FadeEvolutionGalleryProps {
  photos: EvolutionPhotoItem[];
}

export function FadeEvolutionGallery({ photos }: FadeEvolutionGalleryProps) {
  const [resolvedUrls, setResolvedUrls] = useState<Record<string, string>>({});
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function resolveAll() {
      const next: Record<string, string> = {};
      for (const ph of photos) {
        next[ph.id] = await resolvePhotoUrl(ph);
      }
      if (!cancelled) setResolvedUrls(next);
    }
    if (photos.length > 0) void resolveAll();
    return () => {
      cancelled = true;
    };
  }, [photos]);

  useEffect(() => {
    if (viewerIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setViewerIndex(null);
      if (e.key === "ArrowRight") {
        setViewerIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      }
      if (e.key === "ArrowLeft") {
        setViewerIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [viewerIndex, photos.length]);

  const getUrl = (ph: EvolutionPhotoItem) => resolvedUrls[ph.id] || ph.url;

  const initialPhoto = photos.find((p) => p.kind === "ficha") || photos[0];
  const latestPhoto =
    photos.length > 1 && photos[photos.length - 1].id !== initialPhoto?.id
      ? photos[photos.length - 1]
      : null;

  return (
    <div className="space-y-6">
      {/* Side-by-side Fade Comparison */}
      <section className="card-surface p-6 space-y-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
            Evolución visual del fade
          </span>
          <h3 className="font-serif text-xl font-bold">
            Comparativa de evolución (Inicial vs. Más reciente)
          </h3>
        </div>

        {photos.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border p-8 text-center space-y-2">
            <Camera className="h-7 w-7 mx-auto text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Aún no hay fotografías en esta prenda. Sube una en la ficha inicial o al registrar una postura/lavado para ver la comparativa lado a lado.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-5">
            {initialPhoto && (
              <div className="rounded-xl border border-border overflow-hidden bg-background">
                <div className="px-4 py-2.5 border-b border-border flex items-center justify-between text-xs">
                  <span className="font-bold text-foreground">Estado inicial</span>
                  <span className="text-muted-foreground">{formatDate(initialPhoto.date)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setViewerIndex(photos.findIndex((p) => p.id === initialPhoto.id))}
                  className="w-full block aspect-[4/3] bg-black/5 overflow-hidden"
                >
                  <img
                    src={getUrl(initialPhoto)}
                    alt={initialPhoto.title}
                    className="w-full h-full object-cover hover:scale-[1.02] transition-transform"
                  />
                </button>
              </div>
            )}

            <div className="rounded-xl border border-border overflow-hidden bg-background">
              <div className="px-4 py-2.5 border-b border-border flex items-center justify-between text-xs">
                <span className="font-bold text-foreground">Estado más reciente</span>
                {latestPhoto && (
                  <span className="text-muted-foreground">{formatDate(latestPhoto.date)}</span>
                )}
              </div>
              {latestPhoto ? (
                <button
                  type="button"
                  onClick={() => setViewerIndex(photos.findIndex((p) => p.id === latestPhoto.id))}
                  className="w-full block aspect-[4/3] bg-black/5 overflow-hidden"
                >
                  <img
                    src={getUrl(latestPhoto)}
                    alt={latestPhoto.title}
                    className="w-full h-full object-cover hover:scale-[1.02] transition-transform"
                  />
                </button>
              ) : (
                <div className="aspect-[4/3] flex flex-col items-center justify-center p-6 text-center text-muted-foreground gap-2">
                  <Clock className="h-7 w-7 opacity-60" />
                  <p className="text-xs max-w-xs">
                    Registra una segunda foto en una postura o lavado futuro para comparar el progreso de tu desgaste lado a lado.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Full Gallery */}
      {photos.length > 0 && (
        <section className="card-surface p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-xl font-bold">
                Galería cronológica ({photos.length})
              </h3>
              <p className="text-xs text-muted-foreground">
                Toca cualquier fotografía para abrir el visor en pantalla completa.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {photos.map((ph, idx) => (
              <button
                key={ph.id}
                type="button"
                onClick={() => setViewerIndex(idx)}
                className="rounded-xl border border-border overflow-hidden bg-background text-left hover:shadow-md transition-all group"
              >
                <div className="aspect-square overflow-hidden bg-muted">
                  <img
                    src={getUrl(ph)}
                    alt={ph.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-2.5 space-y-0.5">
                  <span className="block text-[11px] font-semibold truncate text-foreground">
                    {ph.title}
                  </span>
                  <span className="block text-[10px] text-muted-foreground">
                    {formatDate(ph.date)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Fullscreen Lightbox */}
      {viewerIndex !== null && photos[viewerIndex] && (
        <div
          onClick={() => setViewerIndex(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full flex flex-col items-center gap-3"
          >
            <div className="w-full flex items-center justify-between text-white text-xs px-1">
              <span className="font-medium">
                {viewerIndex + 1} / {photos.length} · {photos[viewerIndex].title}
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={getUrl(photos[viewerIndex])}
                  download={`denim-fade-${photos[viewerIndex].date}.jpg`}
                  className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-1.5 hover:bg-white/25"
                >
                  <Download className="h-3.5 w-3.5" />
                  Descargar
                </a>
                <button
                  type="button"
                  onClick={() => setViewerIndex(null)}
                  className="rounded-lg bg-white/15 p-1.5 hover:bg-white/25"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative w-full flex items-center justify-center">
              {photos.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setViewerIndex((viewerIndex - 1 + photos.length) % photos.length)
                  }
                  className="absolute left-2 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <img
                src={getUrl(photos[viewerIndex])}
                alt={photos[viewerIndex].title}
                className="max-h-[78vh] max-w-full rounded-xl object-contain shadow-2xl"
              />

              {photos.length > 1 && (
                <button
                  type="button"
                  onClick={() => setViewerIndex((viewerIndex + 1) % photos.length)}
                  className="absolute right-2 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
