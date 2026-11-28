"use client";

import { Navbar } from "@/components/navbar";
import { GarmentForm } from "@/components/garments/garment-form";
import { GarmentList } from "@/components/garments/garment-list";

export default function GarmentsPage() {
  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto p-4 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Prendas</h1>
          <button
            className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90"
          >
            + Nueva prenda
          </button>
        </div>

        <GarmentList />

        <div className="border border-input rounded-lg p-6 mt-4">
          <GarmentForm
            mode="create"
            onSave={() => {}}
            onCancel={() => {}}
          />
        </div>
      </div>
    </>
  );
}
