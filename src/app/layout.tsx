import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Denim Fading Tracker — Bitácora Selvedge & Market | QCI Labs",
  description:
    "Sistema online de seguimiento de evolución de mezclas pesadas, raw denim, jackets y market comunitario. QCI Labs.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen flex flex-col font-sans">
        <Navbar />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-border bg-card py-10 mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-muted-foreground">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="rounded-lg bg-white px-3 py-1.5 border border-border shadow-xs flex items-center">
                <img
                  src="/images/qci-logo.jpeg"
                  alt="QCI Labs"
                  className="h-7 w-auto object-contain"
                />
              </div>
              <div className="text-center sm:text-left">
                <p className="font-semibold text-foreground">
                  Denim Fading Tracker — Un producto oficial de QCI Labs
                </p>
                <p className="text-[11px] text-muted-foreground">
                  División tecnológica QCI Labs (Costa Rica) · Sello de Calidad QCI
                </p>
              </div>
            </div>
            <div className="flex items-center gap-5">
              <a href="/guide" className="hover:text-foreground transition-colors">
                Guía de Uso
              </a>
              <a href="/privacy" className="hover:text-foreground transition-colors">
                Política de Privacidad
              </a>
              <a href="/garments" className="hover:text-foreground transition-colors">
                Mis Prendas
              </a>
              <a href="/market" className="hover:text-foreground transition-colors">
                Market
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
