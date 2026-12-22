"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { BlurImage } from "@/components/BlurImage";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { quickFacts, siteConfig } from "@/data/site";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Hero() {
  const { headline } = siteConfig;

  return (
    <section id="home" className="scroll-mt-20">
      <Container className="pb-16 pt-14 md:pb-24 md:pt-20 lg:pt-28">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item} className="flex items-center gap-3">
            <span className="relative block h-12 w-12 shrink-0 overflow-hidden rounded-full border bg-muted">
              <BlurImage
                src={siteConfig.avatar}
                alt={`Foto ${siteConfig.name}`}
                fill
                priority
                sizes="48px"
                className="object-cover object-top"
              />
            </span>
            <p className="text-sm leading-snug">
              <span className="block font-medium">{siteConfig.name}</span>
              <span className="block text-muted-foreground">
                {siteConfig.role} · {siteConfig.location}
              </span>
            </p>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-10 max-w-4xl text-balance font-heading text-4xl font-medium leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span className="sr-only">{siteConfig.name}. </span>
            {headline.before}
            <em className="italic text-accent-text">{headline.highlight}</em>
            {headline.after}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground"
          >
            {siteConfig.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#portfolio" size="lg">
              Lihat project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            {siteConfig.cvUrl && (
              <Button href={siteConfig.cvUrl} external variant="secondary" size="lg">
                <Download className="h-4 w-4" aria-hidden="true" />
                Unduh CV
              </Button>
            )}
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-16 grid gap-6 border-t pt-6 sm:grid-cols-3 sm:gap-8"
          >
            {quickFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                <dd className="mt-1 leading-snug">{fact.value}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </Container>
    </section>
  );
}