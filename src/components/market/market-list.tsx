"use client";

import { useMarketListings } from "@/hooks/use-market-listings";
import { MarketListingCard } from "./market-listing-card";

export function MarketList() {
  const { listings, loading, error } = useMarketListings();

  if (loading) return <div className="text-muted-foreground">Cargando market…</div>;
  if (error) return <div className="text-destructive">{error}</div>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {listings.length === 0 ? (
        <div className="col-span-3 text-muted-foreground text-center py-8">
          No hay prendas en el market todavía.
        </div>
      ) : (
        listings.map((listing) => (
          <MarketListingCard key={listing.id} listing={listing} />
        ))
      )}
    </div>
  );
}
