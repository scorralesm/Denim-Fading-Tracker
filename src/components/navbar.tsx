"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Shirt,
  BarChart3,
  Store,
  BookOpen,
  ShieldCheck,
  Sparkles,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { ProUpgradeModal } from "@/components/market/pro-upgrade-modal";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/garments", label: "Mis Prendas", icon: Shirt },
  { href: "/report", label: "Bitácora & Fade", icon: BarChart3 },
  { href: "/market", label: "Market", icon: Store },
  { href: "/guide", label: "Guía", icon: BookOpen },
  { href: "/privacy", label: "Privacidad", icon: ShieldCheck },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, isPro, isDevMode, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [proModalOpen, setProModalOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/80 bg-card/90 backdrop-blur-md">
        <div className="h-1 w-full bg-gradient-to-r from-indigo-deep via-selvedge to-copper" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="h-9 w-9 rounded-lg bg-white p-1 flex items-center justify-center shadow-sm ring-1 ring-border">
              <img
                src="/images/q-logo.png"
                alt="Sello de Calidad QCI Labs"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-base sm:text-lg tracking-tight text-foreground">
                  Denim Fading Tracker
                </span>
                <span className="hidden lg:inline-block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  by QCI Labs
                </span>
                {isDevMode && (
                  <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-700 border border-amber-500/30">
                    Local
                  </span>
                )}
              </div>
              <p className="text-[11px] text-muted-foreground hidden sm:block">
                Selvedge &amp; Raw Fade Tracker
              </p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                    active
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            {isAuthenticated ? (
              <>
                <button
                  type="button"
                  onClick={() => setProModalOpen(true)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors border",
                    isPro
                      ? "bg-copper/15 text-copper border-copper/30 hover:bg-copper/25"
                      : "bg-secondary text-secondary-foreground border-border hover:bg-secondary/80"
                  )}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {isPro ? "Plan PRO" : "Subir a PRO"}
                </button>
                <span className="text-xs text-muted-foreground max-w-[140px] truncate">
                  {user?.nombre || user?.email}
                </span>
                <button
                  type="button"
                  onClick={handleSignOut}
                  title="Cerrar sesión"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-destructive hover:border-destructive/40 transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Salir
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="btn-outline !px-3.5 !py-1.5 !text-xs">
                  Iniciar sesión
                </Link>
                <Link href="/register" className="btn-primary !px-3.5 !py-1.5 !text-xs">
                  Crear cuenta
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Abrir menú"
            className="md:hidden rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-card px-4 py-4 space-y-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
              {isAuthenticated ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setProModalOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-copper/15 px-3 py-1.5 text-xs font-semibold text-copper"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {isPro ? "Plan PRO Activo" : "Subir a PRO"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      void handleSignOut();
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-destructive px-3 py-1.5"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Cerrar sesión
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2 w-full">
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="btn-outline !py-2 !text-xs"
                  >
                    Iniciar sesión
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="btn-primary !py-2 !text-xs"
                  >
                    Crear cuenta
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      <ProUpgradeModal
        open={proModalOpen}
        onClose={() => setProModalOpen(false)}
      />
    </>
  );
}
