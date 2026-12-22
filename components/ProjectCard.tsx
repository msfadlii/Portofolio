"use client";

import { motion } from "framer-motion";
import { ProjectThumb } from "@/components/ProjectThumb";
import type { Project } from "@/data/projects";

export function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}) {
  const meta = [project.category, project.year, project.type === "figma" ? "Desain Figma" : null]
    .filter(Boolean)
    .join(" · ");

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.07, ease: "easeOut" }}
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-haspopup="dialog"
        className="group block w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <ProjectThumb
          src={project.thumbnail}
          alt={`Tampilan ${project.title}`}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          fit={project.thumbnailFit}
        />
        <span className="mt-4 block text-sm text-muted-foreground">{meta}</span>
        <span className="mt-1 block font-heading text-xl font-medium leading-snug">
          {project.title}
        </span>
        <span className="mt-2 line-clamp-2 block text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </span>
        <span className="mt-3 block text-sm">{project.tags.slice(0, 3).join(" · ")}</span>
      </button>
    </motion.article>
  );
}