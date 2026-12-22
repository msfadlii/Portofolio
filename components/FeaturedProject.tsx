"use client";

import { ArrowRight } from "lucide-react";
import { ProjectThumb } from "@/components/ProjectThumb";
import { Reveal } from "@/components/Reveal";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function FeaturedProject({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}) {
  const reverse = index % 2 === 1;
  const stack = project.tools && project.tools.length > 0 ? project.tools : project.tags.slice(0, 3);

  return (
    <Reveal>
      <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-haspopup="dialog"
          aria-label={`Buka detail ${project.title}`}
          className={cn(
            "group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:col-span-7",
            reverse && "lg:order-2"
          )}
        >
          <ProjectThumb
            src={project.thumbnail}
            alt={`Tampilan ${project.title}`}
            sizes="(min-width: 1024px) 700px, 100vw"
            fit={project.thumbnailFit}
            tone={reverse ? "sand" : "accent"}
          />
        </button>

        <div className={cn("lg:col-span-5", reverse && "lg:order-1")}>
          <p className="text-sm text-muted-foreground">
            {project.category} · {project.year}
          </p>
          {project.role && (
            <p className="mt-1 text-sm font-medium text-accent-text">{project.role}</p>
          )}

          <h3 className="mt-3 font-heading text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
            {project.title}
          </h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">{project.description}</p>

          {project.highlights && project.highlights.length > 0 && (
            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed">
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
          )}

          <p className="mt-5 text-sm text-muted-foreground">
            <span className="text-foreground">Dibuat dengan</span> {stack.join(", ")}
          </p>

          <button
            type="button"
            onClick={() => onOpen(project)}
            aria-haspopup="dialog"
            className="group/link mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="underline decoration-border underline-offset-4 transition-colors duration-200 group-hover/link:decoration-accent">
              Lihat tampilan lengkap
            </span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </article>
    </Reveal>
  );
}