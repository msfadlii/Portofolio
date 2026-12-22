/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // WebP jauh lebih cepat dienkode dibanding AVIF
    formats: ["image/webp"],
    // Simpan hasil optimasi 30 hari agar tidak diproses ulang
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // Lebih sedikit varian ukuran = lebih sering kena cache
    deviceSizes: [640, 828, 1080, 1200, 1920],
    imageSizes: [96, 192, 384],
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
    ],
  },
};

export default nextConfig;