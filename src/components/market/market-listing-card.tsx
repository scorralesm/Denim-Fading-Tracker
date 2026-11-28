"use client";

import Link from "next/link";
import { formatCurrency } from "@/lib/utils";

interface MarketListingCardProps {
  listing: {
    id: string;
    titulo?: string | null;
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

export function MarketListingCard({
  listing,
  onLike,
  isLiked = false,
  likesCount = 0,
}: MarketListingCardProps) {
  return (
    <div className="border border-input rounded-lg p-4 flex flex-col gap-3">
      <div className="flex-1">
        <div className="flex items-baseline gap-2">
          <h3 className="font-semibold truncate">
            {listing.titulo || listing.tipo}
          </h3>
          <span className="text-xs bg-primary/10 text-primary rounded-full px-2 py-0.5">
            {listing.estado}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          {listing.marca || "—"} {listing.modelo ? `· ${listing.modelo}` : ""}
          {listing.talla ? `· Talla ${listing.talla}` : ""}
        </p>
        <p className="text-sm text-muted-foreground">
          {listing.estado_prenda} • {listing.condicion || "—"}
        </p>
        <p className="text-sm font-medium">
          {listing.precio != null ? formatCurrency(listing.precio, listing.moneda) : "Consultar precio"}
        </p>
        {listing.ubicacion && (
          <p className="text-xs text-muted-foreground">{listing.ubicacion}</p>
        )}
        {listing.envio && (
          <p className="text-xs text-muted-foreground">Envíos disponibles</p>
        )}
      </div>

      <div className="flex items-end gap-2">
        <button
          onClick={onLike}
          className={cn(
            "p-2 rounded-lg transition-colors",
            isLiked
              ? "bg-red-500 text-white"
              : "bg-muted text-muted-foreground hover:bg-red-500 hover:text-white"
          )}
        >
          ♥ {likesCount}
        </button>
        <Link
          href={`/market/${listing.id}`}
          className="text-sm bg-primary text-primary-foreground px-3 py-1.5 rounded-lg hover:bg-primary/90"
        >
          Ver detalle
        </Link>
      </div>
    </div>
  );
}

function cn(
  ...classes: (string | boolean | undefined | null)[]
): string {
  return classes.filter(Boolean).join(" ");
}
