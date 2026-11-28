"use client";

import { Navbar } from "@/components/navbar";

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <div className="max-w-2xl mx-auto p-4 space-y-6">
        <h1 className="text-2xl font-bold">Política de Privacidad</h1>
        <p className="text-muted-foreground">
          Titular: QCI Labs S.A. (Sociedad Anónima, Costa Rica, Ley N° 3284).
        </p>
        <p className="text-sm">
          Para leer la política completa, consulte el documento
          <code>docs/POLITICA_PRIVACIDAD.md</code> del repositorio.
        </p>
      </div>
    </>
  );
}
