import { Download, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { siteConfig } from "@/data/site";
import { getSocialLinks } from "@/lib/social";
import { whatsappUrl } from "@/lib/utils";

export function Contact() {
  const socials = getSocialLinks();
  const waLink = whatsappUrl(
    siteConfig.whatsapp,
    "Halo Fadli, saya melihat portofolio kamu dan ingin bertanya soal pembuatan aplikasi."
  );

  return (
    <section id="contact" className="scroll-mt-20 border-t py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionTitle
            title="Hubungi saya"
            description="Pilih jalur yang paling sesuai. Keduanya sampai ke saya langsung."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-xl border bg-card p-6 sm:p-8">
              <h3 className="font-heading text-2xl font-medium">Untuk lowongan kerja</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Kalau perusahaanmu sedang mencari software developer, silakan unduh CV saya
                atau kirim email. Nanti saya balas.
              </p>
              <p className="mt-4 break-all text-sm">{siteConfig.email}</p>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <Button href={`mailto:${siteConfig.email}`}>
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Kirim email
                </Button>
                {siteConfig.cvUrl && (
                  <Button href={siteConfig.cvUrl} external variant="secondary">
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Unduh CV
                  </Button>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <div className="flex h-full flex-col rounded-xl border bg-card p-6 sm:p-8">
              <h3 className="font-heading text-2xl font-medium">Untuk dibuatkan aplikasi</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Punya kebutuhan seperti sistem pemesanan, pencatatan stok, atau aplikasi
                internal? Ceritakan saja lewat WhatsApp, nanti kita bahas apa yang perlu
                dibuat dan bagaimana mengerjakannya.
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                {siteConfig.whatsapp && (
                  <Button href={waLink} external>
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Chat lewat WhatsApp
                  </Button>
                )}
                <Button href={`mailto:${siteConfig.email}`} variant="secondary">
                  Atau lewat email
                </Button>
              </div>
            </div>
          </Reveal>
        </div>

        {socials.length > 0 && (
          <Reveal className="mt-10">
            <p className="text-sm text-muted-foreground">
              Profil saya di tempat lain:{" "}
              {socials.map((social, i) => (
                <span key={social.label}>
                  {i > 0 && " · "}
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground underline decoration-border underline-offset-4 transition-colors duration-200 hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {social.label}
                  </a>
                </span>
              ))}
            </p>
          </Reveal>
        )}
      </Container>
    </section>
  );
}