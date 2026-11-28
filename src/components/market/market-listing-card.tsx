"use client";

import Link from "next/link";
import { Heart, MapPin, Truck, ArrowUpRight } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";

interface MarketListingCardProps {
  listing: {
    id: string;
    tipo: string;
    marca: string | null;
    modelo: string | null;
    talla: string | null;
    estado_prenda: string;
    precio: number | null;
    moneda: string;
    condicion: string | null;
    fotos: any[];
    ubicacion: string | null;
    envio: boolean;
    estado: string;
    created_at: string;
    seller_user_id: string;
  };
  onLike?: () => void;
  isLiked?: boolean;
  likesCount?: number;
}

const ESTADO_LABELS: Record<string, string> = {
  nuevo: "Nuevo c/ etiquetas",
  usado_poco: "Poco uso / 1 soak",
  usado: "Usado con fades",
  muy_usado: "Vintage / Alto contraste",
  restaurado: "Reparado / Sashiko",
};

const TIPO_LABELS: Record<string, string> = {
  pantalon: "Jeans",
  jacket: "Jacket",
  denim_shirt: "Denim Shirt",
  botas: "Botas",
  otro: "Pieza",
};

export function MarketListingCard({
  listing,
  onLike,
  isLiked = false,
  likesCount = 0,
}: MarketListingCardProps) {
  return (
    <article className="card-surface overflow-hidden flex flex-col justify-between group hover:shadow-md transition-all">
      {/* Header visual swatch */}
      <div className="denim-texture px-5 py-6 text-white relative">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-white/15 backdrop-blur-sm px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider">
            {TIPO_LABELS[listing.tipo] ?? listing.tipo}
          </span>
          {listing.talla && (
            <span className="rounded-md bg-black/35 px-2 py-0.5 font-mono text-xs text-amber-200">
              {listing.talla}
            </span>
          )}
        </div>

        <div className="mt-4">
          <p className="text-xs uppercase tracking-widest text-copper-light font-semibold">
            {listing.marca || "Marca independiente"}
          </p>
          <h3 className="font-serif text-xl font-bold leading-snug line-clamp-2 mt-0.5">
            {listing.modelo || TIPO_LABELS[listing.tipo] || listing.tipo}
          </h3>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xl font-bold text-foreground">
              {listing.precio != null
                ? formatCurrency(listing.precio, listing.moneda)
                : "Consultar"}
            </span>
            <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-secondary-foreground">
              {ESTADO_LABELS[listing.estado_prenda] ?? listing.estado_prenda}
            </span>
          </div>

          {listing.condicion && (
            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
              {listing.condicion}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-muted-foreground">
            {listing.ubicacion && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {listing.ubicacion}
              </span>
            )}
            {listing.envio && (
              <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                <Truck className="h-3.5 w-3.5" />
                Envío disponible
              </span>
            )}
          </div>
        </div>

        <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onLike}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
              isLiked
                ? "bg-selvedge/15 text-selvedge border border-selvedge/30"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            )}
          >
            <Heart className={cn("h-3.5 w-3.5", isLiked && "fill-current")} />
            {likesCount}
          </button>

          <Link
            href={`/market/${listing.id}`}
            className="inline-flex items-center gap-1 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Ver pieza
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
