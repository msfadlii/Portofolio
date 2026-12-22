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

  featured?: boolean;
  highlights?: string[];
  problem?: string;
  process?: string;
  result?: string;
}

export const shots = (folder: string, prefix: string, count: number) =>
  Array.from(
    { length: count },
    (_, i) => `/projects/${folder}/${prefix}-${i + 1}.png`
  );

export const projects: Project[] = [
  // ───────────── PROJECT UTAMA ─────────────
  {
    id: "sistem-manajemen-kerja-praktik",
    featured: true,
    title: "Sistem Manajemen Kerja Praktik",
    description:
      "Sistem untuk mengurus kerja praktik mahasiswa di satu tempat: dari pendaftaran, penunjukan dosen pembimbing, pengumpulan laporan, sampai nilai akhir.",
    longDescription:
      "Sistem untuk mengurus kerja praktik mahasiswa di satu tempat, dari pendaftaran, penunjukan dosen pembimbing, pengumpulan laporan, sampai nilai akhir. Ada tiga jenis akun, yaitu mahasiswa, dosen, dan koordinator, masing-masing dengan tampilan dan fitur sendiri.",
    highlights: [
      "Tiga jenis akun: mahasiswa, dosen, dan koordinator",
      "Alur lengkap dari pendaftaran sampai penilaian akhir",
      "Dikembangkan dengan Scrum dan demo berkala ke pengguna",
    ],
    process:
      "Dikerjakan dengan Scrum. Saya rutin mendemokan hasilnya ke calon pengguna, menyesuaikan fitur dari masukan mereka, lalu mengujinya sebelum dianggap selesai.",
    // problem: "Sebelumnya proses KP diurus dengan ...",
    // result: "Dipakai oleh ... (jumlah pengguna / program studi)",
    type: "screenshot",
    category: "Web",
    tags: ["Laravel", "MySQL", "Bootstrap", "Multi-role", "Sistem Informasi", "Akademik"],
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
    featured: true,
    title: "Aplikasi E-Tiket Umroh",
    description:
      "Sistem untuk mengatur jadwal penerbangan umroh dan menerbitkan e-tiket untuk jemaah.",
    longDescription:
      "Sistem berbasis web untuk mengatur jadwal penerbangan umroh dan menerbitkan e-tiket. Agen perjalanan mengelola jadwal dan data jemaah, lalu e-tiketnya bisa dicetak langsung dari sistem.",
    highlights: [
      "Pengelolaan jadwal penerbangan umroh",
      "Pengisian data jemaah dan pencetakan e-tiket",
      "Tiga panel terpisah: airline, GSA, dan travel agent",
    ],
    // problem: "...",
    // result: "...",
    type: "screenshot",
    category: "Web",
    tags: ["Laravel", "Tailwind CSS", "E-Ticketing", "Umroh", "Travel Agency"],
    thumbnail: "/projects/E-Tiket/gsa-6.png",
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
    id: "project-catering",
    featured: true,
    title: "Web Pemesanan Catering",
    description:
      "Pelanggan memilih menu catering dan membayar online, sementara admin mengelola pesanan, menu, dan laporan penjualan.",
    longDescription:
      "Website pemesanan catering. Pelanggan melihat menu, memesan, dan membayar secara online. Di sisi lain, admin punya panel untuk mengelola pesanan, menu, dan laporan penjualan.",
    highlights: [
      "Pelanggan bisa pesan dan bayar online",
      "Pembayaran lewat payment gateway",
      "Panel admin untuk pesanan, menu, dan laporan penjualan",
    ],
    // problem: "...",
    // result: "...",
    type: "screenshot",
    category: "Web",
    tags: ["Laravel", "MySQL", "Payment Gateway", "Panel Admin", "Pemesanan Online"],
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

  // ───────────── PROJECT LAINNYA ─────────────
  {
    id: "lembaga-pelatihan",
    title: "Website Lembaga Pelatihan Penerbangan",
    description:
      "Website lembaga pelatihan dengan info kursus dan jadwal, plus halaman terpisah untuk admin, instruktur, dan siswa.",
    longDescription:
      "Website lembaga pelatihan penerbangan yang memuat informasi kursus dan jadwal. Admin, instruktur, dan siswa punya halaman masing-masing. Tampilannya dibuat responsif supaya nyaman dibuka dari HP.",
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
      "Rancangan aplikasi mobile untuk memesan makanan di restoran: pilih menu, pesan, bayar, dan pantau status pesanan.",
    longDescription:
      "Rancangan tampilan (Figma) aplikasi mobile untuk memesan makanan di restoran. Pengguna bisa memesan meja, memilih menu, membayar secara digital, dan menerima notifikasi status pesanan. Prototype-nya bisa dicoba langsung di tab Prototype Figma.",
    type: "figma",
    category: "Mobile",
    tags: ["Figma", "UI Design", "Prototype", "Mobile App", "Design System"],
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
      "Aplikasi untuk mencatat barang masuk dan keluar, mencari barang, dan melihat laporan stok spare part di gudang.",
    longDescription:
      "Aplikasi untuk mengelola stok spare part di gudang. Penerimaan dan pengeluaran barang dicatat di sistem, barang bisa dicari dengan cepat, dan laporan stok tersedia kapan saja.",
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
    id: "logbook-perikanan",
    title: "Logbook Perikanan",
    description:
      "Sistem pencatatan data perikanan: operator menginput data, admin memantau dan mengelolanya.",
    longDescription:
      "Sistem pencatatan logbook perikanan untuk mengelola dan menganalisis data. Operator menginput data, sedangkan admin memantau hasil pencatatan dan mengelolanya. Tampilannya saya rancang di Figma dan sudah bisa dicoba sebagai prototype web lewat tombol Live Demo.",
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
      "Rancangan aplikasi dompet digital: isi saldo, transfer, riwayat transaksi, dan pengaturan akun.",
    longDescription:
      "Rancangan tampilan (Figma) aplikasi dompet digital. Fiturnya mencakup isi saldo, transfer dana, riwayat transaksi, dan pengaturan akun. Prototype-nya bisa dicoba di tab Prototype Figma.",
    type: "figma",
    category: "Mobile",
    tags: ["Figma", "Mobile App", "UI Design", "Digital Wallet", "Finance"],
    thumbnail: "/projects/E-Wallet/wallet-1.png",
    images: shots("E-Wallet", "wallet", 4),
    figmaUrl:
      "https://www.figma.com/proto/iK97Jjw6nTQoT5BNefYH75/Untitled?node-id=1-154&p=f&t=SupYsMp1jJK23U7z-8&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A7315&hide-ui=1",
    year: "2025",
    role: "UI Designer",
    tools: ["Figma"],
    duration: "4 minggu",
  },
];