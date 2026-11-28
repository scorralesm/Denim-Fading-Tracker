"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { MarketList } from "@/components/market/market-list";
import { MarketPublishForm } from "@/components/market/market-publish-form";

export default function MarketPage() {
  const [showPublish, setShowPublish] = useState(false);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-accent">
            Comunidad Selvedge
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold">
            Market de Mezclilla y Otros Tipos de Telas
          </h1>
          <p className="text-sm text-muted-foreground">
            Piezas seleccionadas con trazabilidad de uso, gramaje y medidas verificadas.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowPublish(!showPublish)}
          className={showPublish ? "btn-outline" : "btn-copper"}
        >
          {showPublish ? (
            <>
              <X className="h-4 w-4" />
              Cerrar formulario
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              Publicar prenda
            </>
          )}
        </button>
      </div>

      {showPublish && (
        <div className="card-surface p-6 sm:p-8 selvedge-edge pl-7">
          <MarketPublishForm
            onSave={() => setShowPublish(false)}
            onCancel={() => setShowPublish(false)}
          />
        </div>
      )}

      <MarketList />
    </main>
  );
}
