"use client";

import Link from "next/link";

export function Navbar() {
  return (
    <nav className="border-b border-input bg-card sticky top-0 z-20">
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2">
          <Link href="/" className="font-bold text-lg">
            Denim SA
          </Link>
        </div>
        <div className="flex gap-2 sm:flex-1 sm:justify-center">
          <Link href="/" className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-muted">
            Inicio
          </Link>
          <Link href="/garments" className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-muted">
            Mis prendas
          </Link>
          <Link href="/market" className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-muted">
            Market
          </Link>
          <Link href="/report" className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-muted">
            Reporte
          </Link>
          <Link href="/login" className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-muted">
            Iniciar sesión
          </Link>
          <Link href="/register" className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-muted">
            Crear cuenta
          </Link>
        </div>
      </div>
    </nav>
  );
}
