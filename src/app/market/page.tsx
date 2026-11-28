"use client";

import { Navbar } from "@/components/navbar";
import { MarketList } from "@/components/market/market-list";
import { MarketPublishForm } from "@/components/market/market-publish-form";
import { useState } from "react";

export default function MarketPage() {
  const [showPublish, setShowPublish] = useState(false);

  return (
    <>
      <Navbar />
      <div className="max-w-5xl mx-auto p-4 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Market / Comunidad</h1>
          <button
            onClick={() => setShowPublish(true)}
            className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90"
          >
            + Publicar prenda
          </button>
        </div>

        <MarketList />

        {showPublish && (
          <div className="border border-input rounded-lg p-6 mt-4">
            <MarketPublishForm
              onSave={() => setShowPublish(false)}
              onCancel={() => setShowPublish(false)}
            />
          </div>
        )}
      </div>
    </>
  );
}
