export type ProjectType = "screenshot" | "figma";

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  type: ProjectType;
  category: string;
  tags: string[];
  thumbnail: string;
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

const img = (seed: string, w = 1200, h = 800) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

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
    thumbnail: "/projects/KP/koordinator-1.png",
    images: [
      "/projects/KP/login.png",
      ...shots("KP", "mhs", 9),
      ...shots("KP", "dosen", 8),
      ...shots("KP", "koordinator", 15),
    ],
    year: "2026",
    role: "System Analyst & Fullstack Developer",
    tools: ["Laravel", "MySQL", "Bootstrap"],
    duration: "8 minggu",
  },
  {
    id: "e-tiket",
    title: "Aplikasi E-Tiket",
    description:
      "Sistem berbasis web untuk mengelola jadwal penerbangan umroh dan penerbitan e-tiket.",
    longDescription:
      "Sistem berbasis web untuk mengelola jadwal penerbangan umroh dan penerbitan e-tiket. Fitur meliputi manajemen jadwal penerbangan, pengisian data jemaah, dan pencetakan e-tiket. Sistem ini dirancang agar mudah digunakan oleh agen perjalanan dan jemaah.",
    type: "screenshot",
    category: "Web",
    tags: ["Laravel", "Tailwind CSS", "E-Ticketing", "Umroh", "Travel Agency"],
    thumbnail: "/projects/E-Tiket/airline-1.png",
    images: [
      ...shots("E-Tiket", "airline", 9),
      ...shots("E-Tiket", "gsa", 7),
      ...shots("E-Tiket", "travel", 5),
    ],
    year: "2026",
    role: "System Analyst & Fullstack Developer",
    tools: ["Laravel", "Tailwind CSS", "Figma"],
    duration: "8 minggu",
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
    id: "gudang-spare-part",
    title: "Aplikasi Gudang Spare Part",
    description:
      "Aplikasi mobile untuk mengelola stok spare part di gudang.",
    longDescription:
      "Aplikasi mobile untuk mengelola stok spare part di gudang. Fitur meliputi pencatatan penerimaan dan pengeluaran barang, pencarian barang, dan laporan stok.",
    type: "screenshot",
    category: "Web",
    tags: ["Laravel", "Bootstrap", "Inventory Management"],
    thumbnail: "/projects/Gudang/admin-2.png",
    images: [
      ...shots("Gudang", "admin", 12),
      ...shots("Gudang", "gudang", 7),
      ...shots("Gudang", "offline", 1),
      ...shots("Gudang", "online", 1),
    ],
    year: "2025",
    role: "Fullstack Developer",
    tools: ["Laravel", "Bootstrap"],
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
    tags: ["Laravel", "MySQL", "Catering", "Panel Admin", "Pemesanan Online", "Payment Gateway"],
    thumbnail: "/projects/Catering/beranda-1.png",
    images: [
      ...shots("Catering", "beranda", 2),
      ...shots("Catering", "pemesanan", 2),
      ...shots("Catering", "admin", 10),
    ],
    year: "2026",
    role: "System Analyst & Backend Developer",
    tools: ["Laravel", "MySQL", "Figma"],
    duration: "4 minggu",
  },
  {
    id: "logbook-perikanan",
    title: "Logbook Perikanan",
    description:
      "Sistem pencatatan data perikanan untuk pengelolaan dan analisis.",
    longDescription:
      "Sistem pencatatan logbook perikanan untuk mengelola dan menganalisis data perikanan. Tersedia dua peran pengguna: admin untuk mengelola data dan memantau hasil pencatatan, serta operator untuk menginput data. Antarmuka dirancang di Figma dan dipublikasikan sebagai prototype web yang bisa dicoba langsung.",
    type: "figma",
    category: "Web",
    tags: ["Figma", "Dashboard", "Multi-role", "Data Management", "Perikanan"],
    thumbnail: "/projects/Logbook Perikanan/admin-1.png",
    images: [
      ...shots("Logbook Perikanan", "admin", 4),
      ...shots("Logbook Perikanan", "operator", 3),
    ],
    liveUrl: "https://hack-splash-16723148.figma.site",
    year: "2026",
    role: "System Analyst & UI Designer",
    tools: ["Figma"],
    duration: "2 minggu",
  },
  {
    id: "e-wallet",
    title: "E-Wallet",
    description:
      "Aplikasi e-wallet untuk transaksi digital.",
    longDescription:
      "Aplikasi e-wallet untuk transaksi digital. Fitur meliputi pengisian saldo, transfer dana, riwayat transaksi, dan pengelolaan akun.",
    type: "figma",
    category: "Mobile",
    tags: ["Figma", "Mobile App", "UI Design", "Digital Wallet", "Finance"],
    thumbnail: "/projects/E-Wallet/wallet-1.png",
    images: shots("E-Wallet", "wallet", 4),
    year: "2025",
    role: "UI Designer",
    tools: ["Figma"],
    duration: "4 minggu",
    figmaUrl: "https://www.figma.com/proto/iK97Jjw6nTQoT5BNefYH75/Untitled?node-id=1-154&p=f&t=SupYsMp1jJK23U7z-8&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A7315&hide-ui=1",
  },
];