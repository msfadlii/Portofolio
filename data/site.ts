export interface SiteConfig {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  bio: string[];
  description: string;
  keywords: string[];
  location: string;
  email: string;
  /** Nomor WhatsApp format internasional tanpa +, contoh: 6281234567890 */
  whatsapp: string;
  linkedin: string;
  instagram: string;
  github: string;
  /** Link CV (PDF). Kosongkan "" jika tidak ada. Contoh: "/cv.pdf" (taruh di /public) */
  cvUrl: string;
  avatar: string;
  url: string;
  availableForWork: boolean;
  showWhatsAppButton: boolean;
}

export const siteConfig: SiteConfig = {
  name: "M. Sultan Fadli",
  shortName: "Fadli",
  role: "Software Developer",
  tagline:
    "Saya merancang dan membangun produk digital yang rapi, cepat, dan nyaman digunakan.",
  bio: [
    "Saya adalah Software Developer yang berbasis di Surabaya. Saya senang mengubah ide yang rumit menjadi solusi yang sederhana dan mudah dipahami.",
    "Dalam bekerja, saya memadukan riset pengguna, desain di Figma, dan implementasi front-end dengan React serta Tailwind CSS, sehingga hasil akhirnya konsisten dari desain sampai kode.",
  ],
  description:
    "Portofolio Software Developer di Surabaya, Indonesia. Lihat hasil karya berupa website, aplikasi mobile, branding, dan desain Figma.",
  keywords: [
    "portofolio",
    "Software Developer",
    "Web Developer",
    "Mobile Developer",
    "Figma",
    "Laravel",
    "Surabaya",
  ],
  location: "Surabaya, Indonesia",
  email: "msfadliii@gmail.com",
  whatsapp: "6281328819948",
  linkedin: "https://www.linkedin.com/in/m-sultan-fadli-079340334/",
  instagram: "https://www.instagram.com/username",
  github: "https://github.com/msfadlii",
  cvUrl: "/cv.pdf",
  avatar: "/avatar.png",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nama-kamu.vercel.app",
  availableForWork: true,
  showWhatsAppButton: true,
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const skills: string[] = [
  "Laravel",
  "Figma",
  "Prototyping",
  "React.js",
  "Bootstrap",
  "Tailwind CSS",
  "Photoshop",
  "DaVinci Resolve",
  "Git & GitHub",
];

export const stats = [
  { value: "2+", label: "Tahun pengalaman" },
  { value: "25+", label: "Project selesai" },
];

export interface ExperienceItem {
  period: string;
  title: string;
  organization: string;
  description: string;
  type: "work" | "education";
}

export const experiences: ExperienceItem[] = [
  {
    period: "2020 — Sekarang",
    title: "Freelancer",
    organization: "Freelance",
    description:
      "Mengerjakan desain dan pengembangan website serta aplikasi untuk UMKM dan Perusahaan, dari riset, wireframe, prototype, hingga implementasi.",
    type: "work",
  },
  {
    period: "Apr 2025 — Okt 2025",
    title: "Kerja Praktik",
    organization: "Institut Teknologi Adhi Tama Surabaya",
    description:
      "Merancang, membangun dan mengembangkan Sistem Manajemen Kerja Praktik berbasis web menggunakan framework Laravel dan metodologi Scrum. Melaksanakan demonstrasi berkala bersama pihak pengguna, menyesuaikan fitur berdasarkan umpan balik (feedback), serta melakukan pengujian untuk memastikan kesesuaian fungsionalitas sistem.",
    type: "work",
  },
  {
    period: "2022 — 2026",
    title: "S1 Teknik Informatika",
    organization: "Institut Teknologi Adhi Tama Surabaya",
    description:
      "Fokus pada rekayasa perangkat lunak, pengembangan web, pengembangan mobile app, serta desain produk digital.",
    type: "education",
  },
  {
    period: "2018 — 2019",
    title: "Software Tester (Magang)",
    organization: "PT. Vmedis",
    description:
      "Menguji fungsionalitas Vmedis di platform web, desktop, dan mobile. Mendokumentasikan bug secara terstruktur dan membuat laporan di Jira.",
    type: "work",
  },
];