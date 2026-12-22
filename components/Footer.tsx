import { ArrowUp } from "lucide-react";
import { Container } from "@/components/Container";
import { siteConfig } from "@/data/site";
import { getSocialLinks } from "@/lib/social";

export function Footer() {
  const socials = getSocialLinks();

  return (
    <footer className="border-t py-8">
      <Container className="flex flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}, {siteConfig.location}
        </p>

        <ul className="flex flex-wrap items-center gap-x-5">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#home"
          className="inline-flex min-h-[44px] items-center gap-1.5 transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
          Ke atas
        </a>
      </Container>
    </footer>
  );
}