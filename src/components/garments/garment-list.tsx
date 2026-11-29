"use client";

import Link from "next/link";
import {
  CheckCircle2,
  Archive,
  RotateCcw,
  Pencil,
  BarChart3,
  Calendar,
  Scale,
} from "lucide-react";
import { useGarments } from "@/hooks/use-garments";
import { cn, formatDate } from "@/lib/utils";

interface GarmentListProps {
  onEdit?: (id: string) => void;
}

const TIPO_LABELS: Record<string, string> = {
  pantalon: "Jeans / Pantalón",
  jacket: "Jacket",
  denim_shirt: "Denim Shirt",
  otro: "Prenda",
};

export function GarmentList({ onEdit }: GarmentListProps) {
  const {
    garments,
    loading,
    error,
    archiveGarment,
    unarchiveGarment,
    setActiveGarment,
    activeGarment,
  } = useGarments();

  if (loading) {
    return (
      <div className="grid sm:grid-cols-2 gap-4">
        {[1, 2].map((i) => (
          <div
            key={i}
            className="card-surface p-6 h-44 animate-pulse bg-secondary/40"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
        {error}
      </div>
    );
  }

  if (garments.length === 0) {
    return (
      <div className="card-surface p-12 text-center space-y-3">
        <p className="font-serif text-xl font-semibold">
          Tu armario selvedge está vacío
        </p>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Registra tu primer par de jeans o chaqueta cruda con el botón{" "}
          <strong>Nueva prenda</strong> para empezar a medir posturas y lavados.
        </p>
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 gap-5">
      {garments.map((g) => {
        const isActive = activeGarment?.id === g.id && g.estado !== "archivado";
        const isArchived = g.estado === "archivado";

        return (
          <div
            key={g.id}
            className={cn(
              "card-surface p-5 flex flex-col justify-between gap-4 transition-all",
              g.selvedge && "selvedge-edge pl-6",
              isActive && "ring-2 ring-primary shadow-md",
              isArchived && "opacity-60 bg-muted/40"
            )}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-3">
                  {g.foto_portada_url && (
                    <div className="relative h-14 w-14 rounded-xl overflow-hidden border border-border shrink-0 bg-muted shadow-sm">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={g.foto_portada_url}
                        alt={g.modelo || g.marca || "Prenda"}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                      {TIPO_LABELS[g.tipo] ?? g.tipo}
                    </span>
                    {g.selvedge && (
                      <span className="rounded-full bg-selvedge/10 border border-selvedge/25 px-2 py-0.5 text-[10px] font-semibold text-selvedge">
                        Selvedge
                      </span>
                    )}
                    {g.tipo_mezclilla && (
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                        {g.tipo_mezclilla}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-xl font-bold leading-snug">
                    {g.marca || "Sin marca"}{" "}
                    {g.modelo && (
                      <span className="font-sans font-normal text-base text-muted-foreground">
                        · {g.modelo}
                      </span>
                    )}
                  </h3>
                </div>
              </div>

                {isActive ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 text-xs font-semibold text-emerald-700 shrink-0">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Activa
                  </span>
                ) : isArchived ? (
                  <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                    Archivada
                  </span>
                ) : (
                  <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                    En pausa
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
                {g.gramaje_valor && (
                  <span className="inline-flex items-center gap-1 font-medium text-foreground">
                    <Scale className="h-3.5 w-3.5 text-copper" />
                    {g.gramaje_valor} {g.gramaje_unidad || "oz"}
                  </span>
                )}
                {(g.talla_cintura || g.talla_largo) && (
                  <span>
                    Talla {[g.talla_cintura, g.talla_largo].filter(Boolean).join(" ")}
                  </span>
                )}
                {g.color && <span>{g.color}</span>}
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  Desde {formatDate(g.fecha_inicio)}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2">
              <Link
                href={`/report?garment=${g.id}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
              >
                <BarChart3 className="h-3.5 w-3.5" />
                Bitácora &amp; Posturas
              </Link>

              <div className="flex items-center gap-1.5">
                {!isArchived && !isActive && (
                  <button
                    type="button"
                    onClick={() => void setActiveGarment(g.id)}
                    className="rounded-lg bg-primary px-2.5 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    Poner en rotación
                  </button>
                )}

                {onEdit && !isArchived && (
                  <button
                    type="button"
                    onClick={() => onEdit(g.id)}
                    title="Editar prenda"
                    className="rounded-lg border border-border p-1.5 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                )}

                {isArchived ? (
                  <button
                    type="button"
                    onClick={() => void unarchiveGarment(g.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Restaurar
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => void archiveGarment(g.id)}
                    title="Archivar prenda"
                    className="rounded-lg border border-border p-1.5 text-muted-foreground hover:text-destructive hover:border-destructive/40 transition-colors"
                  >
                    <Archive className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
