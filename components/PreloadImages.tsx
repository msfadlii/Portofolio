import Image from "next/image";

/**
 * Memuat gambar di latar belakang tanpa menampilkannya,
 * supaya saat next/prev gambar sudah ada di cache browser.
 */
export function PreloadImages({
  srcs,
  sizes,
  quality,
}: {
  srcs: string[];
  sizes: string;
  quality: number;
}) {
  return (
    <>
      {srcs.map((src) => (
        <Image
          key={src}
          src={src}
          alt=""
          aria-hidden="true"
          width={1200}
          height={750}
          sizes={sizes}
          quality={quality}
          loading="eager"
          className="hidden"
        />
      ))}
    </>
  );
}