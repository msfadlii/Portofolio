"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2, Send, TriangleAlert } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { siteConfig } from "@/data/site";
import { getContactLinks } from "@/lib/social";

type Status = "idle" | "loading" | "success" | "error";

const inputClass =
  "min-h-[48px] w-full rounded-xl border bg-background px-4 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const links = getContactLinks();
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (formspreeId) {
      setStatus("loading");
      try {
        const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
        });
        if (res.ok) {
          setStatus("success");
          form.reset();
        } else {
          setStatus("error");
        }
      } catch {
        setStatus("error");
      }
      return;
    }

    // Fallback: buka aplikasi email lewat mailto
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`Pesan dari ${name} lewat portofolio`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="scroll-mt-20 border-t bg-muted/30 py-20 md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionTitle
              eyebrow="Kontak"
              title="Punya project atau ide? Mari ngobrol."
              description="Saya terbuka untuk project freelance, kolaborasi, maupun peluang kerja. Pilih cara yang paling nyaman untukmu."
            />
            <ul className="mt-8 grid gap-3">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex min-h-[64px] items-center gap-4 rounded-2xl border bg-card p-4 shadow-soft transition-all duration-200 hover:border-accent/40 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent-text">
                      <link.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold">{link.label}</span>
                      <span className="block truncate text-sm text-muted-foreground">
                        {link.value}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={onSubmit}
              className="rounded-3xl border bg-card p-6 shadow-soft sm:p-8"
              aria-label="Form kontak"
            >
              <h3 className="font-heading text-xl font-semibold">Kirim pesan</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {formspreeId
                  ? "Pesanmu akan langsung dikirim ke email saya."
                  : "Tombol kirim akan membuka aplikasi email kamu."}
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium">
                    Nama
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Nama lengkap"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="kamu@email.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium">
                    Pesan
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Ceritakan singkat tentang project atau kebutuhanmu"
                    className={`${inputClass} resize-y py-3`}
                  />
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="mt-6 w-full"
                disabled={status === "loading"}
              >
                {status === "loading" ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
                {status === "loading" ? "Mengirim..." : "Kirim Pesan"}
              </Button>

              <div role="status" aria-live="polite" className="mt-4 min-h-[24px] text-sm">
                {status === "success" && (
                  <p className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Terima kasih! Pesanmu sudah terkirim.
                  </p>
                )}
                {status === "error" && (
                  <p className="flex items-center gap-2 text-red-600 dark:text-red-400">
                    <TriangleAlert className="h-4 w-4" aria-hidden="true" />
                    Pesan gagal terkirim. Coba lagi atau hubungi lewat email.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}