import { BlurImage } from "@/components/BlurImage";
import { cn } from "@/lib/utils";

/**
 * Screenshot di atas alas berwarna, terpotong di bagian bawah.
 * Pakai elemen span supaya aman dipakai di dalam <button>.
 * Parent harus punya class "group" agar efek hover jalan.
 */
export function ProjectThumb({
  src,
  alt,
  sizes,
  fit = "cover",
  tone = "sand",
  priority = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  fit?: "cover" | "contain";
  tone?: "sand" | "accent";
  priority?: boolean;
}) {
  return (
    <span
      className={cn(
        "relative block aspect-[16/10] overflow-hidden rounded-xl",
        tone === "accent" ? "bg-accent/10" : "bg-muted"
      )}
    >
      <span className="absolute inset-x-5 bottom-0 top-5 block overflow-hidden rounded-t-lg border border-b-0 bg-card shadow-[0_10px_30px_-12px_rgb(0_0_0/0.35)] sm:inset-x-8 sm:top-8">
        <BlurImage
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          quality={85}
          className={cn(
            fit === "contain" ? "object-contain" : "object-cover object-top",
            "origin-top group-hover:scale-[1.03]"
          )}
        />
      </span>
    </span>
  );
}