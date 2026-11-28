"use client";

import { useState } from "react";
import { Camera, X } from "lucide-react";
import { processAndStorePhoto, type StoredPhoto } from "@/lib/photos";

interface PhotoPickerProps {
  label?: string;
  userId: string;
  garmentId: string;
  takenAt: string;
  multiple?: boolean;
  photos: StoredPhoto[];
  onChange: (photos: StoredPhoto[]) => void;
}

export function PhotoPicker({
  label = "Fotografías (opcional — EXIF/GPS eliminado automáticamente)",
  userId,
  garmentId,
  takenAt,
  multiple = true,
  photos,
  onChange,
}: PhotoPickerProps) {
  const [processing, setProcessing] = useState(false);

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setProcessing(true);
    try {
      const processed: StoredPhoto[] = [];
      for (const file of files) {
        if (!file.type.startsWith("image/")) continue;
        const stored = await processAndStorePhoto(file, {
          userId,
          garmentId,
          takenAt,
        });
        processed.push(stored);
      }
      onChange(multiple ? [...photos, ...processed] : processed.slice(0, 1));
    } finally {
      setProcessing(false);
      e.target.value = "";
    }
  };

  const removePhoto = (id: string) => {
    onChange(photos.filter((p) => p.id !== id));
  };

  return (
    <div className="space-y-2.5">
      <label className="block text-sm font-medium">{label}</label>
      <div className="flex flex-wrap items-center gap-3">
        <label className="btn-outline !py-2 !px-3.5 !text-xs cursor-pointer">
          <Camera className="h-4 w-4 text-primary" />
          {processing ? "Procesando sin EXIF…" : multiple ? "Elegir fotos" : "Elegir foto"}
          <input
            type="file"
            accept="image/*"
            multiple={multiple}
            onChange={handleFiles}
            disabled={processing}
            className="sr-only"
          />
        </label>
        <span className="text-xs text-muted-foreground">
          {photos.length === 0
            ? "Ninguna foto seleccionada"
            : `${photos.length} ${photos.length === 1 ? "foto lista" : "fotos listas"}`}
        </span>
      </div>

      {photos.length > 0 && (
        <div className="flex flex-wrap gap-2.5 pt-1">
          {photos.map((ph) => (
            <div
              key={ph.id}
              className="relative h-20 w-20 rounded-lg border border-border overflow-hidden bg-muted group"
            >
              <img
                src={ph.url}
                alt={ph.label || "Previsualización"}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => removePhoto(ph.id)}
                title="Quitar foto"
                className="absolute top-1 right-1 rounded-full bg-black/70 p-0.5 text-white hover:bg-destructive transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
