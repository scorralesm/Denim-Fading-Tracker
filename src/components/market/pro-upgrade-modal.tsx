"use client";

import { useState } from "react";
import { Sparkles, Check, X } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

interface ProUpgradeModalProps {
  open: boolean;
  onClose: () => void;
  onUpgrade?: () => void;
}

const PRO_BENEFITS = [
  "Prendas activas y archivadas ilimitadas en tu armario",
  "Publicación y venta directa en el Market comunitario",
  "Exportación completa de reportes técnicos e historial",
  "Pago único Lifetime — cero suscripciones mensuales",
];

export function ProUpgradeModal({
  open,
  onClose,
}: ProUpgradeModalProps) {
  const { isPro } = useAuth();
  const [platform, setPlatform] = useState<"android" | "ios">("android");
  const [loading, setLoading] = useState(false);
  const [infoMsg, setInfoMsg] = useState("");

  if (!open) return null;

  const handleUpgrade = async () => {
    setLoading(true);
    setInfoMsg("");
    try {
      if (platform === "android") {
        setInfoMsg(
          "El flujo nativo Google Play Billing (`denim_fading_tracker_pro_lifetime`) se ejecuta dentro del compilado Android Capacitor."
        );
      } else {
        setInfoMsg(
          "El flujo nativo Apple StoreKit se ejecuta dentro del compilado iOS/macOS Capacitor."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="card-surface w-full max-w-md p-6 sm:p-7 selvedge-edge pl-7 space-y-5 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-copper">
              <Sparkles className="h-3.5 w-3.5" />
              Denim Fading Tracker Lifetime
            </span>
            <h2 className="font-serif text-2xl font-bold mt-0.5">
              {isPro ? "Tu cuenta tiene Plan PRO" : "Desbloquear Plan PRO"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="space-y-2 text-sm">
          {PRO_BENEFITS.map((b) => (
            <li key={b} className="flex items-start gap-2.5">
              <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span className="text-muted-foreground">{b}</span>
            </li>
          ))}
        </ul>

        {!isPro && (
          <>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPlatform("android")}
                disabled={loading}
                className={cn(
                  "rounded-xl border p-3 text-xs font-semibold transition-all",
                  platform === "android"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:bg-secondary"
                )}
              >
                Google Play (Android)
              </button>
              <button
                type="button"
                onClick={() => setPlatform("ios")}
                disabled={loading}
                className={cn(
                  "rounded-xl border p-3 text-xs font-semibold transition-all",
                  platform === "ios"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:bg-secondary"
                )}
              >
                App Store (iOS)
              </button>
            </div>

            <button
              type="button"
              onClick={handleUpgrade}
              disabled={loading}
              className="btn-copper w-full"
            >
              {loading ? "Abriendo tienda…" : "Adquirir Licencia Vitalicia"}
            </button>
          </>
        )}

        {infoMsg && (
          <p className="rounded-lg bg-secondary p-3 text-xs text-secondary-foreground">
            {infoMsg}
          </p>
        )}

        <div className="flex items-center gap-3 pt-1 border-t border-border">
          <img
            src="/images/q-logo.png"
            alt="Sello de Calidad QCI Labs"
            className="h-8 w-8 rounded bg-white p-0.5 border border-border object-contain shrink-0"
          />
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            QCI Labs — Las compras se procesan de forma segura mediante Google
            Play Store o Apple App Store sin exponer datos de tarjeta.
          </p>
        </div>
      </div>
    </div>
  );
}
