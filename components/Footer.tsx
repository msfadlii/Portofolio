import { ArrowUp } from "lucide-react";
import { Container } from "@/components/Container";
import { siteConfig } from "@/data/site";
import { getSocialLinks } from "@/lib/social";

export function Footer() {
  const socials = getSocialLinks();

  return (
    <footer className="border-t py-10">
      <Container className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <p className="text-center text-sm text-muted-foreground md:text-left">
          © {new Date().getFullYear()} .
        </p>

        <ul className="flex items-center gap-2" aria-label="Media sosial">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border bg-card text-muted-foreground transition-colors duration-200 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <social.icon className="h-5 w-5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#home"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border bg-card px-5 text-sm font-medium transition-colors duration-200 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
          Kembali ke atas
        </a>
      </Container>
    </footer>
  );
}