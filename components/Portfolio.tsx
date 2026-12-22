"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Container } from "@/components/Container";
import { FeaturedProject } from "@/components/FeaturedProject";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectModal } from "@/components/ProjectModal";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { projects, type Project } from "@/data/projects";

const featured = projects.filter((p) => p.featured);
const others = projects.filter((p) => !p.featured);

export function Portfolio() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="portfolio" className="scroll-mt-20 border-t py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionTitle
            title="Project"
            description="Sebagian besar berupa sistem informasi berbasis web. Klik salah satu untuk melihat tampilan lengkapnya."
          />
        </Reveal>

        <div className="mt-14 space-y-20 md:space-y-28">
          {featured.map((project, i) => (
            <FeaturedProject key={project.id} project={project} index={i} onOpen={setSelected} />
          ))}
        </div>

        {others.length > 0 && (
          <div className="mt-24 md:mt-32">
            <Reveal>
              <h3 className="font-heading text-2xl font-medium tracking-tight sm:text-3xl">
                Project lainnya
              </h3>
            </Reveal>
            <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} onOpen={setSelected} />
              ))}
            </div>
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