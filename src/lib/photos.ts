/**
 * Client-side photo processing (EXIF/GPS stripped via HTML5 Canvas)
 * and private Supabase Storage upload / signed URL resolution.
 */

import { createClient } from "@/lib/supabase/client";

export interface StoredPhoto {
  id: string;
  url: string;
  storagePath?: string;
  takenAt: string;
  label?: string;
}

function hasSupabaseEnv(): boolean {
  return Boolean(
    typeof window !== "undefined" &&
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(objectUrl);
      reject(err);
    };
    img.src = objectUrl;
  });
}

function renderCleanCanvas(img: HTMLImageElement, maxDim: number): HTMLCanvasElement {
  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
  const width = Math.max(1, Math.round(img.naturalWidth * scale));
  const height = Math.max(1, Math.round(img.naturalHeight * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.drawImage(img, 0, 0, width, height);
  }
  return canvas;
}

/**
 * Re-encodes an image via canvas so EXIF/GPS metadata is stripped before storage.
 * Uses private Supabase Storage when configured, or compact JPEG data URL in local dev mode.
 */
export async function processAndStorePhoto(
  file: File,
  opts: { userId: string; garmentId: string; takenAt: string; label?: string }
): Promise<StoredPhoto> {
  const img = await loadImageFromFile(file);
  const id = `ph_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  if (hasSupabaseEnv()) {
    const canvas = renderCleanCanvas(img, 1280);
    const blob = await new Promise<Blob | null>((res) =>
      canvas.toBlob(res, "image/jpeg", 0.8)
    );
    if (blob) {
      const supabase = createClient();
      const storagePath = `${opts.userId}/${opts.garmentId}/${id}.jpg`;
      const { error } = await supabase.storage
        .from("garment-photos")
        .upload(storagePath, blob, { contentType: "image/jpeg", upsert: false });

      if (!error) {
        const { data: signed } = await supabase.storage
          .from("garment-photos")
          .createSignedUrl(storagePath, 3600);
        return {
          id,
          url: signed?.signedUrl || "",
          storagePath,
          takenAt: opts.takenAt,
          label: opts.label,
        };
      }
    }
  }

  // Local / dev fallback: compact EXIF-free JPEG data URL for localStorage safety
  const localCanvas = renderCleanCanvas(img, 640);
  const dataUrl = localCanvas.toDataURL("image/jpeg", 0.7);
  return {
    id,
    url: dataUrl,
    takenAt: opts.takenAt,
    label: opts.label,
  };
}

/**
 * Resolves fresh signed URLs for private Supabase Storage photos, or returns local URLs directly.
 */
export async function resolvePhotoUrl(photo: StoredPhoto): Promise<string> {
  if (!photo) return "";
  if (photo.storagePath && hasSupabaseEnv()) {
    const supabase = createClient();
    const { data } = await supabase.storage
      .from("garment-photos")
      .createSignedUrl(photo.storagePath, 3600);
    if (data?.signedUrl) return data.signedUrl;
  }
  return photo.url || "";
}
