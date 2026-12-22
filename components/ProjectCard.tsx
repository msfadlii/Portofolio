"use client";

import { motion } from "framer-motion";
import { Image as ImageIcon, Maximize2, PenTool } from "lucide-react";
import { Badge } from "@/components/Badge";
import { BlurImage } from "@/components/BlurImage";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}) {
  const isFigma = project.type === "figma";
  const fit =
    project.thumbnailFit === "contain" ? "object-contain" : "object-cover object-top";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08, ease: "easeOut" }}
      className="group h-full"
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-haspopup="dialog"
        className="flex h-full w-full flex-col overflow-hidden rounded-2xl border bg-card text-left shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          <BlurImage
            src={project.thumbnail}
            alt={`Thumbnail ${project.title}`}
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
            quality={85}
            className={cn(fit, "group-hover:scale-105")}
          />

          <div className="absolute left-3 top-3">
            <Badge className="border-transparent bg-background/85 text-foreground backdrop-blur-md">
              {isFigma ? (
                <PenTool className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {isFigma ? "Figma" : "Screenshot"}
            </Badge>
          </div>

          <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/60 via-black/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-neutral-900">
              Lihat Detail
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <p className="text-xs font-medium text-muted-foreground">
            {project.category} · {project.year}
          </p>
          <h3 className="font-heading text-lg font-semibold leading-snug">{project.title}</h3>
          <p className="line-clamp-2 text-sm text-muted-foreground">{project.description}</p>
          <ul className="mt-auto flex flex-wrap gap-2 pt-2" aria-label="Teknologi">
            {project.tags.slice(0, 3).map((tag) => (
              <li key={tag}>
                <Badge variant="outline">{tag}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </button>
    </motion.article>
  );
}