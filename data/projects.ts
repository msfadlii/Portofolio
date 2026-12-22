export type ProjectType = "screenshot" | "figma";

export interface Project {
  id: string;
  title: string;
  /** Deskripsi singkat (tampil di kartu) */
  description: string;
  /** Deskripsi lengkap (tampil di modal). Opsional, default memakai description */
  longDescription?: string;
  type: ProjectType;
  category: string;
  /** Tag teknologi/topik. Kartu menampilkan 3 tag pertama, modal menampilkan semuanya */
  tags: string[];
  thumbnail: string;
  /** "cover" (default, sedikit terpotong tapi rapi) atau "contain" (gambar tampil utuh) */
  thumbnailFit?: "cover" | "contain";
  images: string[];
  figmaUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  year: string;
  role?: string;
  tools?: string[];
  duration?: string;
}

export const categories = ["Web", "Mobile"] as const;

/** Gambar placeholder (hanya untuk project dummy). */
const img = (seed: string, w = 1200, h = 800) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

/**
 * Membuat daftar gambar berurutan.
 * shots("KP", "mhs", 3) -> /projects/KP/mhs-1.png, mhs-2.png, mhs-3.png
 * Menambah gambar baru: taruh file-nya lalu naikkan angka jumlahnya.
 */
const shots = (folder: string, prefix: string, count: number) =>
  Array.from(
    { length: count },
    (_, i) => `/projects/${folder}/${prefix}-${i + 1}.png`
  );

export const projects: Project[] = [
  {
    id: "sistem-manajemen-kerja-praktik",
    title: "Sistem Manajemen Kerja Praktik",
    description:
      "Sistem berbasis web untuk mengelola proses kerja praktik mahasiswa, mulai dari pendaftaran hingga penilaian.",
    longDescription:
      "Sistem berbasis web untuk mengelola proses kerja praktik mahasiswa, mulai dari pendaftaran hingga penilaian. Fitur meliputi pendaftaran mahasiswa, penugasan dosen pembimbing, pengumpulan laporan, dan penilaian akhir. Sistem ini dirancang agar mudah digunakan oleh mahasiswa, dosen, dan staf administrasi.",
    type: "screenshot",
    category: "Web",
    tags: ["Laravel", "MySQL", "Multi-role", "Bootstrap", "Sistem Informasi", "Akademik"],
    thumbnail: "/projects/KP/login.png",
    images: [
      ...shots("KP", "mhs", 9),
      ...shots("KP", "dosen", 8),
      ...shots("KP", "koordinator", 15),
    ],
    year: "2026",
    role: "System Analyst & Fullstack Developer",
    tools: ["Laravel", "MySQL", "Bootstrap"],
    duration: "8 minggu",
  },
  // CATATAN: project ini masih DUMMY (gambar dari picsum). Ganti atau hapus.
  {
    id: "aplikasi-keuangan",
    title: "Aplikasi Keuangan Pribadi",
    description:
      "Aplikasi mobile untuk mencatat pemasukan, pengeluaran, dan target tabungan.",
    longDescription:
      "Aplikasi pencatat keuangan pribadi dengan alur input transaksi yang singkat, grafik pengeluaran bulanan, dan fitur target tabungan. Tampilan dirancang ringan dan ramah satu tangan agar mudah dipakai sehari-hari.",
    type: "screenshot",
    category: "Mobile",
    tags: ["React Native", "UI Design", "Chart"],
    thumbnail: img("finance-thumb", 800, 600),
    images: [img("finance-1"), img("finance-2"), img("finance-3"), img("finance-4")],
    year: "2025",
    role: "UI/UX Designer & Developer",
    tools: ["React Native", "Expo", "Figma"],
    duration: "2 bulan",
  },
  {
    id: "lembaga-pelatihan",
    title: "Website Lembaga Pelatihan Penerbangan",
    description:
      "Website lembaga pelatihan penerbangan dengan informasi kursus, jadwal.",
    longDescription:
      "Website lembaga pelatihan penerbangan dengan informasi kursus, jadwal. Website ini dirancang responsif agar dapat diakses dengan baik di berbagai perangkat.",
    type: "screenshot",
    category: "Web",
    tags: ["Laravel", "Figma", "Multi-role", "Dashboard", "Responsive"],
    thumbnail: "/projects/Lembaga Pelatihan/admin-1.png",
    images: [
      ...shots("Lembaga Pelatihan", "admin", 20),
      ...shots("Lembaga Pelatihan", "instruktur", 7),
      ...shots("Lembaga Pelatihan", "siswa", 7),
    ],
    year: "2024",
    role: "System Analyst & Backend Developer",
    tools: ["Laravel", "Figma"],
    duration: "4 minggu",
  },
  {
    id: "pemesanan-resto",
    title: "Aplikasi Pemesanan Menu Restoran",
    description:
      "Aplikasi mobile untuk memesan makanan di restoran, melihat menu, dan melakukan pembayaran.",
    longDescription:
      "Aplikasi mobile untuk memesan makanan di restoran, melihat menu, dan melakukan pembayaran. Fitur meliputi pemesanan meja, pemilihan menu, pembayaran digital, dan notifikasi status pesanan.",
    // "figma" = modal membuka prototype Figma lebih dulu (tab Galeri untuk screenshot).
    // Ubah ke "screenshot" jika ingin langsung tampil galeri.
    type: "figma",
    category: "Mobile",
    tags: ["Figma", "UI Design", "Prototype", "Mobile App", "Design System", "Food & Beverage"],
    thumbnail: "/projects/Resto/resto-1.png",
    images: shots("Resto", "resto", 16),
    figmaUrl:
      "https://www.figma.com/proto/4WWzwwWTLn8kdkJBRW9vx4/Aplikasi-Pemesanan-Resto?node-id=1-3085&t=irktHAP6iFWdGyKE-1&starting-point-node-id=1%3A3085",
    year: "2025",
    role: "UI Designer",
    tools: ["Figma"],
    duration: "5 minggu",
  },
  {
    id: "project-catering",
    title: "Web Pemesanan Catering",
    description:
      "Sistem pemesanan catering berbasis web yang memungkinkan pelanggan untuk memesan menu catering secara online, melihat menu, dan melakukan pembayaran.",
    longDescription:
      "Sistem pemesanan catering berbasis web yang memungkinkan pelanggan untuk memesan menu catering secara online, melihat menu, dan melakukan pembayaran. Sistem ini juga menyediakan panel admin untuk mengelola pesanan, menu, dan laporan penjualan.",
    type: "screenshot",
    category: "Web",
    tags: ["Laravel", "MySQL", "Catering", "Panel Admin", "Pemesanan Online"],
    thumbnail: "/projects/Catering/beranda-1.png",
    images: [
      ...shots("Catering", "beranda", 2),
      ...shots("Catering", "pemesanan", 2),
      ...shots("Catering", "admin", 10),
    ],
    year: "2024",
    role: "System Analyst & Backend Developer",
    tools: ["Laravel", "MySQL", "Figma"],
    duration: "8 minggu",
  },
  {
    id: "logbook-perikanan",
    title: "Logbook Perikanan",
    description:
      "Sistem pencatatan data perikanan untuk pengelolaan dan analisis.",
    // Silakan sesuaikan dengan fitur asli sistemnya.
    longDescription:
      "Sistem pencatatan logbook perikanan untuk mengelola dan menganalisis data perikanan. Tersedia dua peran pengguna: admin untuk mengelola data dan memantau hasil pencatatan, serta operator untuk menginput data. Antarmuka dirancang di Figma dan dipublikasikan sebagai prototype web yang bisa dicoba langsung.",
    type: "screenshot",
    category: "Web",
    tags: ["Figma", "Dashboard", "Multi-role", "Data Management", "Perikanan"],
    thumbnail: "/projects/Logbook Perikanan/admin-1.png",
    images: [
      ...shots("Logbook Perikanan", "admin", 4),
      ...shots("Logbook Perikanan", "operator", 3),
    ],
    // figma.site adalah website hasil publish, jadi dipakai sebagai liveUrl (bukan figmaUrl)
    liveUrl: "https://hack-splash-16723148.figma.site",
    year: "2025",
    role: "System Analyst & UI Designer",
    tools: ["Figma"],
    duration: "2 minggu",
  },
];