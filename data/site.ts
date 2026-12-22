export interface SiteConfig {
  name: string;
  shortName: string;
  role: string;
  /** Kalimat besar di hero. "highlight" tampil miring dan berwarna aksen */
  headline: { before: string; highlight: string; after: string };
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
  showWhatsAppButton: boolean;
}

export const siteConfig: SiteConfig = {
  name: "M. Sultan Fadli",
  shortName: "Fadli",
  role: "Software Developer",
  headline: {
    before: "Saya developer yang membuat ",
    highlight: "sistem informasi berbasis web",
    after: ", dari menggali kebutuhan sampai bisa dipakai.",
  },
  // CEK: sesuaikan kalau ada yang tidak pas
  tagline:
    "Lulusan Teknik Informatika ITATS Surabaya. Saya paling sering memakai Laravel dan MySQL, dengan rancangan tampilan di Figma. Sekarang saya mencari pekerjaan sebagai software developer, dan terbuka juga kalau ada yang ingin dibuatkan aplikasi.",
  // CEK: tiga paragraf ini saya susun dari data pengalamanmu
  bio: [
    "Saya M. Sultan Fadli, lulusan S1 Teknik Informatika ITATS (2026) dan tinggal di Surabaya. Sebagian besar project saya berupa sistem informasi berbasis web, misalnya untuk mengurus kerja praktik, menerbitkan e-tiket umroh, memesan catering, dan mencatat stok gudang.",
    "Dalam satu project saya biasanya merangkap beberapa peran: menganalisis kebutuhan, menggambar tampilan di Figma, lalu menulis kodenya dengan Laravel. Waktu kerja praktik, saya memakai Scrum dan rutin mendemokan hasilnya ke calon pengguna supaya fiturnya bisa disesuaikan dari masukan mereka.",
    "Saya juga pernah magang sebagai software tester di PT Vmedis, jadi sudah terbiasa mencari bug dan menuliskannya dengan jelas di Jira.",
  ],
  description:
    "Portofolio M. Sultan Fadli, software developer di Surabaya. Sistem informasi berbasis web dengan Laravel: kerja praktik, e-tiket umroh, pemesanan catering, dan lainnya.",
  keywords: [
    "portofolio",
    "Software Developer",
    "Web Developer",
    "Laravel",
    "Sistem Informasi",
    "Surabaya",
  ],
  location: "Surabaya",
  email: "msfadliii@gmail.com",
  whatsapp: "6281328819948",
  linkedin: "https://www.linkedin.com/in/m-sultan-fadli-079340334/",
  instagram: "", // kosong = tidak ditampilkan
  github: "https://github.com/msfadlii",
  cvUrl: "/cv.pdf",
  avatar: "/avatar.png",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nama-kamu.vercel.app",
  showWhatsAppButton: false,
};

export const navLinks = [
  { label: "Beranda", href: "#home" },
  { label: "Project", href: "#portfolio" },
  { label: "Tentang", href: "#about" },
  { label: "Kontak", href: "#contact" },
];

/** Tiga fakta singkat di bawah hero */
export const quickFacts = [
  { label: "Pendidikan", value: "S1 Teknik Informatika, ITATS Surabaya (2022–2026)" },
  { label: "Sehari-hari memakai", value: "Laravel, MySQL, Figma" },
  { label: "Saat ini", value: "Mencari kerja, dan menerima pesanan pembuatan aplikasi" },
];

export interface SkillGroup {
  label: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  { label: "Backend", items: ["PHP", "Laravel", "Python", "MySQL", "Firebase"], },
  { label: "Frontend", items: ["JavaScript", "Alpine.js", "React.js", "Bootstrap", "Tailwind CSS"] },
  { label: "Mobile Development", items: ["Flutter", "Java"], },
  { label: "Tools & Workflow", items: ["Git & GitHub", "Docker"], },
  { label: "Desain", items: ["Figma"] },
  { label: "Lainnya", items: ["Photoshop", "DaVinci Resolve"] },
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
    title: "Freelance",
    organization: "Mandiri",
    description:
      "Mengerjakan website dan aplikasi untuk UMKM dan perusahaan, dari wireframe dan prototype sampai jadi.",
    type: "work",
  },
  {
    period: "Apr 2025 — Okt 2025",
    title: "Kerja Praktik",
    organization: "Institut Teknologi Adhi Tama Surabaya",
    description:
      "Membangun Sistem Manajemen Kerja Praktik berbasis web dengan Laravel dan metode Scrum. Rutin mendemokan hasilnya ke pengguna, menyesuaikan fitur dari masukan mereka, dan menguji sistem sampai fungsinya sesuai.",
    type: "work",
  },
  {
    period: "2022 — 2026",
    title: "S1 Teknik Informatika",
    organization: "Institut Teknologi Adhi Tama Surabaya",
    description:
      "Mendalami rekayasa perangkat lunak, pengembangan web dan aplikasi mobile, serta desain produk digital.",
    type: "education",
  },
  {
    period: "2018 — 2019",
    title: "Software Tester (Magang)",
    organization: "PT Vmedis",
    description:
      "Menguji fitur Vmedis di versi web, desktop, dan mobile, lalu mencatat bug dengan rapi dan melaporkannya lewat Jira.",
    type: "work",
  },
];