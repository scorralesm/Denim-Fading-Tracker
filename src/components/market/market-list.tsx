"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useMarketListings } from "@/hooks/use-market-listings";
import { useMarketInteractions } from "@/hooks/use-market-interactions";
import { MarketListingCard } from "./market-listing-card";

const FILTERS = [
  { value: "all", label: "Todas" },
  { value: "pantalon", label: "Jeans" },
  { value: "jacket", label: "Jackets" },
  { value: "denim_shirt", label: "Camisas" },
  { value: "otro", label: "Otros" },
];

export function MarketList() {
  const { user } = useAuth();
  const { listings, loading, error } = useMarketListings();
  const { toggleLike, hasLiked, countLikes } = useMarketInteractions();
  const [filterTipo, setFilterTipo] = useState("all");

  const filtered =
    filterTipo === "all"
      ? listings
      : listings.filter((l) => l.tipo === filterTipo);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1, 2, 3].map((i) => (
          <div key={i} className="card-surface h-72 animate-pulse bg-secondary/40" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
        {error}
      </div>
    );
  }

  const uid = user?.id ?? "dev-user-001";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => setFilterTipo(f.value)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              filterTipo === f.value
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card-surface p-12 text-center space-y-2">
          <p className="font-serif text-xl font-semibold">
            No hay publicaciones en esta categoría
          </p>
          <p className="text-sm text-muted-foreground">
            Sé el primero en publicar una prenda con el botón superior.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((listing) => (
            <MarketListingCard
              key={listing.id}
              listing={listing}
              isLiked={hasLiked(listing.id, uid)}
              likesCount={countLikes(listing.id)}
              onLike={() => void toggleLike(listing.id, uid)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
