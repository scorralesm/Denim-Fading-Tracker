"use client";

import { useState } from "react";
import { useGarments } from "@/hooks/use-garments";
import { formatDate } from "@/lib/utils";

export function GarmentList() {
  const { garments, loading, error, archiveGarment, setActiveGarment, activeGarment } =
    useGarments();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  if (loading) return <div className="text-muted-foreground">Cargando prendas…</div>;
  if (error) return <div className="text-destructive">{error}</div>;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Mis prendas</h2>
        {activeGarment && (
          <span className="text-xs font-medium bg-green-100 text-green-800 rounded-full px-3 py-1">
            Activa: {activeGarment.marca || activeGarment.modelo || activeGarment.tipo}
          </span>
        )}
      </div>

      {garments.length === 0 ? (
        <div className="text-muted-foreground text-center py-8">
          No tienes prendas registradas. Crea tu primera prenda.
        </div>
      ) : (
        <div className="grid gap-4">
          {garments.map((g) => (
            <div
              key={g.id}
              className={cn(
                "border border-input rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
                g.estado === "archivado" ? "opacity-50" : ""
              )}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2">
                  <h3 className="font-semibold truncate">
                    {g.marca || g.modelo || g.tipo}
                  </h3>
                  {g.estado === "archivado" && (
                    <span className="text-xs text-muted-foreground">Archivada</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {g.tipo} • {g.color || "—"} • {formatDate(g.fecha_inicio)}
                </p>
                {g.talla_cintura && g.talla_largo && (
                  <p className="text-sm text-muted-foreground">
                    Talla {g.talla_cintura} {g.talla_largo}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 sm:ml-4">
                {g.estado !== "archivado" && (
                  <>
                    {activeGarment?.id !== g.id ? (
                      <button
                        onClick={() => setActiveGarment(g.id)}
                        className="text-xs bg-primary text-primary-foreground px-3 py-1.5 rounded-lg hover:bg-primary/90"
                      >
                        Activar
                      </button>
                    ) : (
                      <span className="text-xs bg-green-100 text-green-800 px-3 py-1.5 rounded-lg">
                        Activa
                      </span>
                    )}
                    <button
                      onClick={() => archiveGarment(g.id)}
                      className="text-xs text-destructive hover:bg-destructive/10 px-3 py-1.5 rounded-lg"
                    >
                      Archivar
                    </button>
                  </>
                )}
                {deletingId === g.id ? (
                  <button
                    onClick={() => {
                      setDeletingId(null);
                      void archiveGarment(g.id);
                    }}
                    className="text-xs text-destructive"
                  >
                    ¿Seguro?
                  </button>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
