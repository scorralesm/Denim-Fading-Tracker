"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { GarmentForm } from "@/components/garments/garment-form";
import { GarmentList } from "@/components/garments/garment-list";
import { useGarments } from "@/hooks/use-garments";

export default function GarmentsPage() {
  const { garments, activeGarment } = useGarments();
  const [formState, setFormState] = useState<{
    open: boolean;
    mode: "create" | "edit";
    garmentId?: string;
  }>({ open: false, mode: "create" });

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-accent">
            Colección Personal
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold">
            Mis Prendas ({garments.filter((g) => g.estado !== "archivado").length})
          </h1>
          <p className="text-sm text-muted-foreground">
            {activeGarment
              ? `En rotación actual: ${activeGarment.marca ?? ""} ${activeGarment.modelo ?? ""}`
              : "Selecciona una prenda activa para registrar tus posturas diarias."}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setFormState((prev) =>
              prev.open
                ? { open: false, mode: "create" }
                : { open: true, mode: "create" }
            )
          }
          className={formState.open ? "btn-outline" : "btn-copper"}
        >
          {formState.open ? (
            <>
              <X className="h-4 w-4" />
              Cerrar formulario
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              Nueva prenda
            </>
          )}
        </button>
      </div>

      {formState.open && (
        <div className="card-surface p-6 sm:p-8 selvedge-edge pl-7 animate-in fade-in slide-in-from-top-2 duration-200">
          <GarmentForm
            mode={formState.mode}
            garmentId={formState.garmentId}
            onSave={() => setFormState({ open: false, mode: "create" })}
            onCancel={() => setFormState({ open: false, mode: "create" })}
          />
        </div>
      )}

      <GarmentList
        onEdit={(id) =>
          setFormState({ open: true, mode: "edit", garmentId: id })
        }
      />
    </main>
  );
}
