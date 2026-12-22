"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github,
  Globe,
  Maximize2,
  X,
} from "lucide-react";
import { BlurImage } from "@/components/BlurImage";
import { Button } from "@/components/Button";
import { ImageLightbox } from "@/components/ImageLightbox";
import { PreloadImages } from "@/components/PreloadImages";
import type { Project } from "@/data/projects";
import { MODAL_IMAGE_QUALITY, MODAL_IMAGE_SIZES, neighborSrcs } from "@/lib/images";
import { cn } from "@/lib/utils";

const slideVariants = {
  enter: (direction: number) => ({ x: direction > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction > 0 ? -80 : 80, opacity: 0 }),
};

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-1 text-sm font-medium">{children}</dd>
    </div>
  );
}

function CaseBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </h3>
      <p className="mt-2 text-sm leading-relaxed">{children}</p>
    </div>
  );
}

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const thumbListRef = useRef<HTMLUListElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const images = project.images.length > 0 ? project.images : [project.thumbnail];
  const isFigma = project.type === "figma" && Boolean(project.figmaUrl);

  const [view, setView] = useState<"embed" | "gallery">(isFigma ? "embed" : "gallery");
  const [[index, direction], setPage] = useState<[number, number]>([0, 0]);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const paginate = useCallback(
    (dir: number) => {
      setPage(([current]) => [(current + dir + images.length) % images.length, dir]);
    },
    [images.length]
  );

  const closeLightbox = useCallback(() => setLightboxOpen(false), []);

  // Kunci scroll body, fokus ke dialog, kembalikan fokus saat ditutup
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();

    return () => {
      document.body.style.overflow = originalOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  // Geser strip thumbnail agar gambar aktif selalu terlihat
  useEffect(() => {
    const list = thumbListRef.current;
    const thumb = thumbRefs.current[index];
    if (!list || !thumb) return;
    list.scrollTo({
      left: thumb.offsetLeft - list.clientWidth / 2 + thumb.clientWidth / 2,
      behavior: "smooth",
    });
  }, [index, view]);

  // Keyboard: ESC, panah kiri/kanan, dan focus trap
  // (saat lightbox terbuka, event sudah dihentikan oleh lightbox)
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (view === "gallery" && images.length > 1) {
        if (e.key === "ArrowLeft") paginate(-1);
        if (e.key === "ArrowRight") paginate(1);
      }

      if (e.key === "Tab" && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const activeEl = document.activeElement;

        if (e.shiftKey && (activeEl === first || activeEl === panelRef.current)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && activeEl === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [images.length, onClose, paginate, view]);

  function onDragEnd(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (info.offset.x < -60 || info.velocity.x < -500) paginate(1);
    else if (info.offset.x > 60 || info.velocity.x > 500) paginate(-1);
  }

  const embedUrl = project.figmaUrl
    ? `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(project.figmaUrl)}`
    : "";

  const showGallery = view === "gallery" || !isFigma;

  const stack = Array.from(new Set([...(project.tools ?? []), ...project.tags]));

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-stretch justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`modal-title-${project.id}`}
        tabIndex={-1}
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="relative z-10 flex h-full min-h-0 w-full flex-col overflow-hidden bg-background shadow-2xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-6xl sm:rounded-3xl sm:border"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b px-4 py-3 sm:px-6">
          <p className="font-heading text-lg font-medium">Detail project</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail project"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border bg-card transition-colors duration-200 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Konten */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="grid gap-6 p-4 sm:p-6 lg:grid-cols-5 lg:gap-8">
            {/* Media */}
            <div className="min-w-0 lg:col-span-3">
              {isFigma && images.length > 0 && (
                <div
                  className="mb-4 inline-flex rounded-full border bg-muted/60 p-1"
                  role="group"
                  aria-label="Tampilan media"
                >
                  {(
                    [
                      { value: "embed", label: "Prototype Figma" },
                      { value: "gallery", label: "Galeri" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.value}
                      type="button"
                      onClick={() => setView(tab.value)}
                      aria-pressed={view === tab.value}
                      className={cn(
                        "min-h-[40px] rounded-full px-4 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                        view === tab.value
                          ? "bg-background text-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              )}

              {!showGallery && isFigma ? (
                <div className="relative h-[60vh] min-h-[320px] overflow-hidden rounded-2xl border bg-muted lg:h-[520px]">
                  <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-muted" />
                  <iframe
                    className="relative h-full w-full"
                    title={`Embed Figma: ${project.title}`}
                    src={embedUrl}
                    loading="lazy"
                    allowFullScreen
                  />
                </div>
              ) : (
                <>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border bg-muted">
                    <AnimatePresence initial={false} custom={direction} mode="popLayout">
                      <motion.div
                        key={index}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        drag={images.length > 1 ? "x" : false}
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.2}
                        onDragEnd={onDragEnd}
                        onTap={() => setLightboxOpen(true)}
                        className={cn(
                          "absolute inset-0 cursor-zoom-in",
                          images.length > 1 && "active:cursor-grabbing"
                        )}
                      >
                        <BlurImage
                          src={images[index]}
                          alt={`${project.title}, gambar ${index + 1} dari ${images.length}`}
                          fill
                          priority
                          sizes={MODAL_IMAGE_SIZES}
                          quality={MODAL_IMAGE_QUALITY}
                          draggable={false}
                          className="select-none object-contain"
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Muat gambar sebelum/sesudahnya di latar belakang */}
                    <PreloadImages
                      srcs={neighborSrcs(images, index)}
                      sizes={MODAL_IMAGE_SIZES}
                      quality={MODAL_IMAGE_QUALITY}
                    />

                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label="Perbesar gambar"
                      aria-haspopup="dialog"
                      className="absolute right-3 top-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border bg-background/85 backdrop-blur-md transition-colors duration-200 hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <Maximize2 className="h-5 w-5" aria-hidden="true" />
                    </button>

                    {images.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() => paginate(-1)}
                          aria-label="Gambar sebelumnya"
                          className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border bg-background/85 backdrop-blur-md transition-colors duration-200 hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => paginate(1)}
                          aria-label="Gambar berikutnya"
                          className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border bg-background/85 backdrop-blur-md transition-colors duration-200 hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          <ChevronRight className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <p
                          className="absolute bottom-3 right-3 z-10 rounded-full bg-background/85 px-3 py-1 text-xs font-medium backdrop-blur-md"
                          aria-live="polite"
                        >
                          {index + 1} / {images.length}
                        </p>
                      </>
                    )}
                  </div>

                  {images.length > 1 && (
                    <ul
                      ref={thumbListRef}
                      className="relative mt-3 flex gap-2 overflow-x-auto pb-2"
                      aria-label="Pilih gambar"
                    >
                      {images.map((src, i) => (
                        <li key={`${src}-${i}`} className="shrink-0">
                          <button
                            ref={(el) => {
                              thumbRefs.current[i] = el;
                            }}
                            type="button"
                            onClick={() => setPage([i, i > index ? 1 : -1])}
                            aria-label={`Lihat gambar ${i + 1}`}
                            aria-current={i === index}
                            className={cn(
                              "relative block h-14 w-20 overflow-hidden rounded-lg border-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                              i === index
                                ? "border-accent"
                                : "border-transparent opacity-70 hover:opacity-100"
                            )}
                          >
                            <BlurImage
                              src={src}
                              alt=""
                              fill
                              sizes="80px"
                              quality={50}
                              className="object-cover object-top"
                            />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}
            </div>

            {/* Info */}
            <div className="min-w-0 lg:col-span-2">
              <p className="text-sm text-muted-foreground">
                {project.category} · {project.year}
              </p>
              <h2
                id={`modal-title-${project.id}`}
                className="mt-2 font-heading text-3xl font-medium leading-tight tracking-tight"
              >
                {project.title}
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {project.longDescription ?? project.description}
              </p>

              {project.problem && <CaseBlock label="Latar belakang">{project.problem}</CaseBlock>}

              {project.highlights && project.highlights.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Fitur utama
                  </h3>
                  <ul className="mt-2 space-y-2 text-sm leading-relaxed">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.process && <CaseBlock label="Cara pengerjaan">{project.process}</CaseBlock>}
              {project.result && <CaseBlock label="Hasil">{project.result}</CaseBlock>}

              <dl className="mt-6 grid grid-cols-2 gap-4 border-y py-5">
                {project.role && <Detail label="Peran">{project.role}</Detail>}
                {project.duration && <Detail label="Durasi">{project.duration}</Detail>}
              </dl>

              <div className="mt-5">
                <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Dibuat dengan
                </h3>
                <p className="mt-2 text-sm leading-relaxed">{stack.join(" · ")}</p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {project.figmaUrl && (
                  <Button href={project.figmaUrl} external>
                    Buka di Figma
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                )}
                {project.liveUrl && (
                  <Button href={project.liveUrl} external variant="secondary">
                    <Globe className="h-4 w-4" aria-hidden="true" />
                    Live Demo
                  </Button>
                )}
                {project.githubUrl && (
                  <Button href={project.githubUrl} external variant="secondary">
                    <Github className="h-4 w-4" aria-hidden="true" />
                    GitHub
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {lightboxOpen && (
          <ImageLightbox
            images={images}
            index={index}
            direction={direction}
            title={project.title}
            onPaginate={paginate}
            onClose={closeLightbox}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}