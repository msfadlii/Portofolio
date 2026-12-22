import { Badge } from "@/components/Badge";
import { BlurImage } from "@/components/BlurImage";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { siteConfig, skills, stats } from "@/data/site";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t bg-muted/30 py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] border bg-muted shadow-soft">
              <BlurImage
                src={siteConfig.avatar}
                alt={`Foto ${siteConfig.name}`}
                fill
                sizes="(min-width: 1024px) 384px, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionTitle
              eyebrow="Tentang saya"
              title="Desain yang bagus lahir dari pemahaman yang dalam"
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {siteConfig.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h3 className="mt-8 text-sm font-semibold uppercase tracking-widest text-foreground">
              Skill & Tools
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li key={skill}>
                  <Badge variant="accent" className="px-4 py-1.5 text-sm">
                    {skill}
                  </Badge>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-16">
          <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border bg-card p-6 text-center shadow-soft">
                <dt className="order-2 mt-1 text-sm text-muted-foreground">{stat.label}</dt>
                <dd className="text-gradient font-heading text-4xl font-extrabold">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}