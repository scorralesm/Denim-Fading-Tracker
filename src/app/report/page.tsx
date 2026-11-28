"use client";

import { Navbar } from "@/components/navbar";
import { WearEventForm } from "@/components/garments/wear-event-form";
import { CareEventForm } from "@/components/garments/care-event-form";
import { useState } from "react";

export default function ReportPage() {
  const [activeTab, setActiveTab] = useState<"usos" | "cuidados" | "reporte">("usos");

  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto p-4 space-y-6">
        <h1 className="text-2xl font-bold">Reporte</h1>

        <div className="flex gap-2 border-b border-input mb-4">
          <button
            onClick={() => setActiveTab("usos")}
            className={`px-4 py-2 text-sm font-medium border-b-2 ${activeTab === "usos" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:bg-muted"}`}
          >
            Usos / Posturas
          </button>
          <button
            onClick={() => setActiveTab("cuidados")}
            className={`px-4 py-2 text-sm font-medium border-b-2 ${activeTab === "cuidados" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:bg-muted"}`}
          >
            Cuidado / Lavado
          </button>
          <button
            onClick={() => setActiveTab("reporte")}
            className={`px-4 py-2 text-sm font-medium border-b-2 ${activeTab === "reporte" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:bg-muted"}`}
          >
            Reporte
          </button>
        </div>

        {activeTab === "usos" && (
          <div className="space-y-4">
            <WearEventForm garmentId={"dev-garment-001"} onSave={() => {}} onCancel={() => {}} />
          </div>
        )}

        {activeTab === "cuidados" && (
          <div className="space-y-4">
            <CareEventForm garmentId={"dev-garment-001"} onSave={() => {}} onCancel={() => {}} />
          </div>
        )}

        {activeTab === "reporte" && (
          <div className="bg-card border border-input rounded-lg p-6">
            <h2 className="text-lg font-bold mb-4">KPIs de la prenda</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-xs text-muted-foreground">Total de usos</p>
                <p className="text-2xl font-semibold">—</p>
              </div>
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-xs text-muted-foreground">Total de lavados</p>
                <p className="text-2xl font-semibold">—</p>
              </div>
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-xs text-muted-foreground">Días acumulados</p>
                <p className="text-2xl font-semibold">—</p>
              </div>
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-xs text-muted-foreground">Horas de uso</p>
                <p className="text-2xl font-semibold">—</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              Los KPIs y timelines se calculan a partir de los registros guardados.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
