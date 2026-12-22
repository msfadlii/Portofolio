"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/Container";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectModal } from "@/components/ProjectModal";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { categories, projects, type Project, type ProjectType } from "@/data/projects";
import { cn } from "@/lib/utils";

type TypeFilter = "all" | ProjectType;

const typeTabs: { value: TypeFilter; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "screenshot", label: "Screenshot" },
  { value: "figma", label: "Figma" },
];

const categoryOptions = ["Semua", ...categories];

export function Portfolio() {
  const [type, setType] = useState<TypeFilter>("all");
  const [category, setCategory] = useState<string>("Semua");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          (type === "all" || p.type === type) &&
          (category === "Semua" || p.category === category)
      ),
    [type, category]
  );

  return (
    <section id="portfolio" className="scroll-mt-20 py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Portofolio"
            title="Karya pilihan yang pernah saya kerjakan"
            description="Kumpulan hasil karya berupa screenshot website/aplikasi dan desain Figma. Klik kartu untuk melihat detail lengkap."
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-col gap-4">
          <div
            className="inline-flex w-fit max-w-full rounded-full border bg-muted/60 p-1"
            role="group"
            aria-label="Filter tipe project"
          >
            {typeTabs.map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setType(tab.value)}
                aria-pressed={type === tab.value}
                className={cn(
                  "relative min-h-[44px] rounded-full px-4 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-5",
                  type === tab.value
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {type === tab.value && (
                  <motion.span
                    layoutId="type-pill"
                    className="absolute inset-0 rounded-full bg-background shadow-sm"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
            {categoryOptions.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
                className={cn(
                  "min-h-[44px] rounded-full border px-4 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  category === cat
                    ? "border-foreground bg-foreground text-background"
                    : "bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {cat === "Semua" ? "Semua kategori" : cat}
              </button>
            ))}
          </div>
        </Reveal>

        <p className="mt-8 text-sm text-muted-foreground" aria-live="polite">
          Menampilkan {filtered.length} project
        </p>

        <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="mt-6 rounded-2xl border border-dashed p-10 text-center text-muted-foreground">
            Belum ada project pada kategori ini.
          </div>
        )}
      </Container>

      <AnimatePresence>
        {selected && (
          <ProjectModal
            key={selected.id}
            project={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}