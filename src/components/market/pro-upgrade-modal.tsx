"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { validatePlayBillingReceipt } from "@/lib/payments/play-billing";
import { validateStoreKitReceipt } from "@/lib/payments/storekit";
import { cn } from "@/lib/utils";

interface ProUpgradeModalProps {
  open: boolean;
  onClose: () => void;
  onUpgrade?: () => void;
}

export function ProUpgradeModal({
  open,
  onClose,
  onUpgrade,
}: ProUpgradeModalProps) {
  const { isPro, plan } = useAuth();
  const [platform, setPlatform] = useState<"android" | "ios" | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  const handleUpgrade = async () => {
    setLoading(true);
    setError("");
    try {
      if (platform === "android") {
        // Aquí se llamaría al plugin de Capacitor para Play Billing
        // const purchase = await window.Plugins.PlayBilling.launchPurchaseFlow("denim_sa_pro_lifetime");
        // await validatePlayBillingReceipt(purchase.purchaseToken, purchase.productId);
        setError("Integración Play Billing pendiente de plugin de Capacitor.");
      } else if (platform === "ios") {
        // Aquí se llamaría al plugin de Capacitor para StoreKit
        setError("Integración StoreKit pendiente de plugin de Capacitor.");
      } else {
        setError("Selecciona una plataforma.");
      }
    } catch (err: unknown) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-card border border-input rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Desbloquear Pro — QCI Labs S.A.</h2>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-destructive"
          >
            ✕
          </button>
        </div>

        <p className="text-muted-foreground mb-6">
          Con Pro obtienes: prendas ilimitadas, exportación PDF/HTML y acceso al
          market. Compra única (Lifetime), sin suscripción mensual.
        </p>

        <div className="space-y-3 mb-6">
          <button
            onClick={() => setPlatform("android")}
            disabled={loading}
            className={cn(
              "w-full py-3 rounded-lg border font-medium transition-colors",
              platform === "android"
                ? "bg-primary text-primary-foreground border-primary"
                : "border-input hover:bg-muted"
            )}
          >
            Google Play Store (Android)
          </button>
          <button
            onClick={() => setPlatform("ios")}
            disabled={loading}
            className={cn(
              "w-full py-3 rounded-lg border font-medium transition-colors",
              platform === "ios"
                ? "bg-primary text-primary-foreground border-primary"
                : "border-input hover:bg-muted"
            )}
          >
            App Store (iOS / macOS)
          </button>
        </div>

        {platform && (
          <button
            onClick={handleUpgrade}
            disabled={loading || error}
            className={cn(
              "w-full py-3 rounded-lg font-medium disabled:opacity-50",
              loading ? "bg-muted" : "bg-green-600 text-white hover:bg-green-700"
            )}
          >
            {loading ? "Procesando compra…" : `Comprar Pro (${platform})`}
          </button>
        )}

        {error && <p className="text-sm text-destructive mt-4">{error}</p>}

        <p className="text-xs text-muted-foreground mt-4">
          QCI Labs S.A. — Los pagos se procesan a través de Google Play Store /
          Apple App Store. Nunca manejamos tus datos de tarjeta directamente.
        </p>

        <div className="flex justify-end mt-6">
          <button onClick={onClose} className="text-muted-foreground hover:text-destructive">
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
