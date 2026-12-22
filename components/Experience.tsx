import { Briefcase, GraduationCap } from "lucide-react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { experiences } from "@/data/site";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Perjalanan"
            title="Pengalaman & pendidikan"
            align="center"
          />
        </Reveal>

        <ol className="relative mx-auto mt-12 max-w-3xl border-l pl-8 sm:pl-10">
          {experiences.map((exp, i) => {
            const Icon = exp.type === "work" ? Briefcase : GraduationCap;
            return (
              <li key={`${exp.title}-${exp.period}`} className="relative pb-10 last:pb-0">
                <span className="absolute -left-[calc(2rem+17px)] top-0 grid h-8 w-8 place-items-center rounded-full border bg-background text-accent-text sm:-left-[calc(2.5rem+17px)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <Reveal delay={i * 0.05}>
                  <p className="text-sm font-medium text-accent-text">{exp.period}</p>
                  <h3 className="mt-1 font-heading text-xl font-semibold">{exp.title}</h3>
                  <p className="text-sm font-medium text-muted-foreground">{exp.organization}</p>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    {exp.description}
                  </p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}