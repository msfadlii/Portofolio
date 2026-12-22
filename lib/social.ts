import {
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { whatsappUrl } from "@/lib/utils";

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
  external: boolean;
}

const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export function getSocialLinks(): ContactLink[] {
  const links: ContactLink[] = [
    {
      label: "LinkedIn",
      value: strip(siteConfig.linkedin),
      href: siteConfig.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: "Instagram",
      value: strip(siteConfig.instagram),
      href: siteConfig.instagram,
      icon: Instagram,
      external: true,
    },
    {
      label: "GitHub",
      value: strip(siteConfig.github),
      href: siteConfig.github,
      icon: Github,
      external: true,
    },
  ];
  return links.filter((l) => l.href);
}

export function getContactLinks(): ContactLink[] {
  const links: ContactLink[] = [];

  if (siteConfig.email) {
    links.push({
      label: "Email",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      icon: Mail,
      external: false,
    });
  }

  if (siteConfig.whatsapp) {
    links.push({
      label: "WhatsApp",
      value: `+${siteConfig.whatsapp}`,
      href: whatsappUrl(siteConfig.whatsapp, "Halo, saya ingin berdiskusi tentang project."),
      icon: MessageCircle,
      external: true,
    });
  }

  return [...links, ...getSocialLinks()];
}