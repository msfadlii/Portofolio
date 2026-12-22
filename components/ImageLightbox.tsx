"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PreloadImages } from "@/components/PreloadImages";
import {
  LIGHTBOX_IMAGE_QUALITY,
  LIGHTBOX_IMAGE_SIZES,
  MODAL_IMAGE_QUALITY,
  MODAL_IMAGE_SIZES,
  neighborSrcs,
} from "@/lib/images";
import { cn } from "@/lib/utils";

const variants = {
  enter: (direction: number) => ({ x: direction > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction > 0 ? -60 : 60, opacity: 0 }),
};

const controlClass =
  "inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-colors duration-200 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

/**
 * Dua lapis: lapisan bawah memakai varian yang sama dengan di modal
 * (sudah ada di cache, tampil instan), lapisan atas versi lebih tajam
 * yang muncul dengan fade begitu selesai dimuat.
 */
function LightboxSlide({ src, alt }: { src: string; alt: string }) {
  const [sharpLoaded, setSharpLoaded] = useState(false);

  return (
    <>
      <Image
        src={src}
        alt=""
        aria-hidden="true"
        fill
        sizes={MODAL_IMAGE_SIZES}
        quality={MODAL_IMAGE_QUALITY}
        draggable={false}
        className="select-none object-contain"
      />
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes={LIGHTBOX_IMAGE_SIZES}
        quality={LIGHTBOX_IMAGE_QUALITY}
        draggable={false}
        onLoad={() => setSharpLoaded(true)}
        className={cn(
          "select-none object-contain transition-opacity duration-200",
          sharpLoaded ? "opacity-100" : "opacity-0"
        )}
      />
    </>
  );
}

export function ImageLightbox({
  images,
  index,
  direction,
  title,
  onPaginate,
  onClose,
}: {
  images: string[];
  index: number;
  direction: number;
  title: string;
  onPaginate: (dir: number) => void;
  onClose: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const hasMany = images.length > 1;

  // Fokus ke tombol tutup, kembalikan fokus saat ditutup
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => previouslyFocused?.focus?.();
  }, []);

  // Keyboard. Memakai fase capture + stopPropagation agar
  // ESC/panah/Tab tidak ikut diproses oleh modal di belakangnya.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (hasMany && e.key === "ArrowLeft") {
        e.stopPropagation();
        onPaginate(-1);
        return;
      }
      if (hasMany && e.key === "ArrowRight") {
        e.stopPropagation();
        onPaginate(1);
        return;
      }
      if (e.key === "Tab" && rootRef.current) {
        e.stopPropagation();
        const focusable = Array.from(
          rootRef.current.querySelectorAll<HTMLElement>("button:not([disabled])")
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (!active || !rootRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", onKeyDown, true);
    return () => document.removeEventListener("keydown", onKeyDown, true);
  }, [hasMany, onClose, onPaginate]);

  function onDragEnd(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (info.offset.x < -60 || info.velocity.x < -500) onPaginate(1);
    else if (info.offset.x > 60 || info.velocity.x > 500) onPaginate(-1);
  }

  return (
    <motion.div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau gambar: ${title}`}
      className="fixed inset-0 z-[100] bg-black/95"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Tutup pratinjau gambar"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className={cn(controlClass, "absolute right-4 top-4 z-10")}
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={index}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.25, ease: "easeOut" }}
          drag={hasMany ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={onDragEnd}
          onClick={(e) => e.stopPropagation()}
          className="absolute inset-x-4 inset-y-20 sm:inset-x-24 sm:inset-y-16"
        >
          <LightboxSlide
            src={images[index]}
            alt={`${title}, gambar ${index + 1} dari ${images.length}`}
          />
        </motion.div>
      </AnimatePresence>

      {/* Muat gambar sebelum/sesudahnya di latar belakang */}
      <PreloadImages
        srcs={neighborSrcs(images, index)}
        sizes={LIGHTBOX_IMAGE_SIZES}
        quality={LIGHTBOX_IMAGE_QUALITY}
      />

      {hasMany && (
        <>
          <button
            type="button"
            aria-label="Gambar sebelumnya"
            onClick={(e) => {
              e.stopPropagation();
              onPaginate(-1);
            }}
            className={cn(controlClass, "absolute left-4 top-1/2 z-10 -translate-y-1/2")}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Gambar berikutnya"
            onClick={(e) => {
              e.stopPropagation();
              onPaginate(1);
            }}
            className={cn(controlClass, "absolute right-4 top-1/2 z-10 -translate-y-1/2")}
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
          <p
            aria-live="polite"
            className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-md"
          >
            {index + 1} / {images.length}
          </p>
        </>
      )}
    </motion.div>
  );
}