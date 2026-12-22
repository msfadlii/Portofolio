"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { BlurImage } from "@/components/BlurImage";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { siteConfig } from "@/data/site";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden scroll-mt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-120px] h-[420px] w-[min(720px,140vw)] -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute -right-24 top-1/2 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </div>

      <Container className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-32">
        <motion.div variants={container} initial="hidden" animate="show">
          {siteConfig.availableForWork && (
            <motion.p
              variants={item}
              className="mb-6 inline-flex items-center gap-2 rounded-full border bg-card/70 px-4 py-2 text-sm text-muted-foreground backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Terbuka untuk project baru
            </motion.p>
          )}

          <motion.h1
            variants={item}
            className="text-balance font-heading text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Halo, saya {siteConfig.name}.
            <span className="text-gradient mt-2 block">{siteConfig.role}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl"
          >
            {siteConfig.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="#portfolio" size="lg">
              Lihat Portofolio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="#contact" variant="secondary" size="lg">
              Hubungi Saya
            </Button>
            {siteConfig.cvUrl && (
              <Button href={siteConfig.cvUrl} external variant="ghost" size="lg">
                <Download className="h-4 w-4" aria-hidden="true" />
                Unduh CV
              </Button>
            )}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[320px] sm:max-w-sm"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border bg-muted shadow-soft">
            <BlurImage
              src={siteConfig.avatar}
              alt={`Foto ${siteConfig.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 384px, 320px"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-4 left-4 inline-flex items-center gap-2 rounded-2xl border bg-background/85 px-4 py-3 text-sm font-medium shadow-soft backdrop-blur-md">
            <MapPin className="h-4 w-4 text-accent-text" aria-hidden="true" />
            {siteConfig.location}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}