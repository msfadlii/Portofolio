import { BlurImage } from "@/components/BlurImage";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { experiences, siteConfig, skillGroups } from "@/data/site";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t bg-muted/40 py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionTitle title="Tentang saya" />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-xl border bg-muted lg:mx-0">
              <BlurImage
                src={siteConfig.avatar}
                alt={`Foto ${siteConfig.name}`}
                fill
                sizes="(min-width: 1024px) 320px, 80vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="space-y-5 text-lg leading-relaxed">
              {siteConfig.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h3 className="mt-10 font-heading text-xl font-medium">Yang biasa saya pakai</h3>
            <dl className="mt-4 divide-y border-y">
              {skillGroups.map((group) => (
                <div key={group.label} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3 text-sm">
                  <dt className="text-muted-foreground">{group.label}</dt>
                  <dd>{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <h3 className="font-heading text-2xl font-medium tracking-tight sm:text-3xl">
            Pengalaman dan pendidikan
          </h3>
          <ol className="mt-6 divide-y border-y">
            {experiences.map((exp) => (
              <li
                key={`${exp.title}-${exp.period}`}
                className="grid gap-2 py-6 md:grid-cols-[11rem_1fr] md:gap-8"
              >
                <p className="text-sm text-muted-foreground">{exp.period}</p>
                <div>
                  <h4 className="font-heading text-lg font-medium">{exp.title}</h4>
                  <p className="text-sm text-muted-foreground">{exp.organization}</p>
                  <p className="mt-3 max-w-2xl leading-relaxed">{exp.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}