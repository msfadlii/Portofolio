/**
 * Pengaturan gambar yang dipakai bersama oleh modal dan lightbox.
 * Nilai yang sama menghasilkan URL yang sama, sehingga browser memakai cache.
 */
export const MODAL_IMAGE_SIZES = "(min-width: 1024px) 760px, 100vw";
export const MODAL_IMAGE_QUALITY = 80;

export const LIGHTBOX_IMAGE_SIZES = "(min-width: 1280px) 1280px, 100vw";
export const LIGHTBOX_IMAGE_QUALITY = 80;

/** Gambar sebelum dan sesudah gambar aktif (untuk preload). */
export function neighborSrcs(images: string[], index: number): string[] {
  if (images.length < 2) return [];
  const next = images[(index + 1) % images.length];
  const prev = images[(index - 1 + images.length) % images.length];
  return Array.from(new Set([next, prev])).filter((src) => src !== images[index]);
}