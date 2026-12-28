export const brand = {
  name: "ASCEN LABS",
  shortName: "Ascen",
  tagline: "Digital product studio",
  headline: ["Kami bangun", "produk digital"],
  subheadline:
    "Studio yang mengerjakan web, API, dan antarmuka dari sketsa awal sampai rilis ke produksi.",
  location: "Makassar, Indonesia",
};

export const about = {
  paragraphs: [
    "ASCEN LABS adalah studio produk digital di Makassar. Tim kami kecil, jadi Anda bicara langsung dengan orang yang mendesain dan menulis kodenya.",
    "Kami mengerjakan proyek dari riset dan wireframe sampai deployment, lalu membantu pemeliharaannya setelah rilis.",
    "Selama pengerjaan, kami menunjukkan demo secara berkala supaya Anda bisa memberi masukan sebelum proyek selesai.",
  ],
  stats: [
    { label: "Berdiri sejak", value: "2023" },
    { label: "Rata-rata rilis", value: "4-8 minggu" },
    { label: "Basis", value: "Makassar, ID" },
  ],
};

/*
 * ── TIM ──────────────────────────────────────────────────────────────────────
 * DATA CONTOH — ganti dengan anggota tim yang sebenarnya.
 * photo   → taruh di public/team/ (persegi, mis. 400×400 .webp).
 *           Biarkan "" → tampil inisial nama.
 * links   → opsional; hapus yang tidak dipakai.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const team = [
  {
    name: "Nama Anggota",
    role: "Founder · Full-stack Engineer",
    bio: "Memegang arsitektur dan backend, memastikan setiap rilis stabil di produksi.",
    photo: "",
    links: { github: "", linkedin: "" },
  },
  {
    name: "Nama Anggota",
    role: "Frontend Engineer",
    bio: "Menerjemahkan desain jadi antarmuka yang cepat, rapi, dan responsif.",
    photo: "",
    links: { github: "", linkedin: "" },
  },
  {
    name: "Nama Anggota",
    role: "Product Designer",
    bio: "Riset ringan, wireframe, sampai design system yang siap dipakai developer.",
    photo: "",
    links: { linkedin: "" },
  },
  {
    name: "Nama Anggota",
    role: "Backend Engineer",
    bio: "Merancang API dan database yang aman, terdokumentasi, dan mudah dikembangkan.",
    photo: "",
    links: { github: "", linkedin: "" },
  },
];

export const services = [
  {
    id: "01",
    title: "Web Application",
    description:
      "Aplikasi web yang cepat dan responsif. Kami membangunnya dengan React, Next.js, atau Laravel Livewire.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Livewire", "Vite"],
  },
  {
    id: "02",
    title: "Mobile App",
    description:
      "Aplikasi Android dengan React Native, sampai terbit di Google Play.",
    tags: ["React Native", "Expo", "Firebase", "NativeWind"],
  },
  {
    id: "03",
    title: "Backend & API",
    description:
      "REST API yang aman dan terdokumentasi, termasuk rancangan database-nya.",
    tags: ["Laravel", "Go", "Node.js", "Express", "PostgreSQL", "MySQL", "REST API"],
  },
  {
    id: "04",
    title: "Product Design",
    description:
      "Wireframe, prototipe, dan design system yang siap dipakai developer.",
    tags: ["Figma", "Prototyping", "Design System", "Wireframe"],
  },
  {
    id: "05",
    title: "Infrastructure",
    description:
      "Setup server, pipeline deployment, dan monitoring setelah rilis.",
    tags: ["Docker", "CI/CD", "AWS", "Vercel", "Linux", "Git"],
  },
];

/*
 * ── FORMAT PROYEK ────────────────────────────────────────────────────────────
 * Salin blok di bawah ini untuk setiap proyek. Timpa contoh yang ada.
 *
 * {
 *   name: "Nama Proyek",              // wajib — judul yang tampil
 *   category: "E-commerce",           // wajib — label singkat, 1–2 kata
 *   year: "2025",                     // wajib — tahun rilis
 *   description: "Satu-dua kalimat.", // wajib — apa yang dibangun & untuk siapa
 *   tags: ["React", "Laravel"],       // wajib — stack utama, 2–4 item
 *   image: "/work/nama-file.png",     // opsional — taruh file di folder public/work/
 *                                     //   rasio ideal 16:10 (mis. 800×500 px)
 *                                     //   biarkan "" → tampil placeholder inisial
 *   github: "https://github.com/...", // opsional — hapus/kosongkan jika privat
 *   live: "https://...",              // opsional — hapus/kosongkan jika belum rilis
 *   caseStudy: { ... },               // opsional — muncul tombol "Lihat studi kasus"
 * }
 *
 * caseStudy (lihat contoh di proyek Geely). client, duration, dan results
 * boleh dikosongkan:
 *   client, duration, scope  → ringkasan singkat di bagian atas
 *   challenge                → masalah klien sebelum proyek, 1 paragraf
 *   solution                 → daftar poin apa yang kami bangun
 *   results                  → 2–3 angka hasil: { value: "3×", label: "..." }
 *
 * Urutan di array = urutan tampil di halaman (paling atas tampil pertama).
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const work = [
  {
    name: "Geely Ricklean Group Makassar",
    category: "Company Profile & Lead Tracking",
    year: "2026",
    description:
      "Showroom digital Geely Makassar untuk menampilkan informasi produk, mengumpulkan leads, mendukung penjualan, dan melayani aftersales.",
    tags: ["React", "Laravel", "MySQL"],
    image: "work/geely.webp",
    github: "",
    live: "",
    caseStudy: {
      // DATA CONTOH — ganti dengan cerita & angka proyek yang sebenarnya.
      client: "Geely Ricklean Group Makassar",
      duration: "6 minggu",
      scope: "Desain UI, frontend, backend, dashboard leads",
      challenge:
        "Informasi unit, promo, dan jadwal test drive tersebar di media sosial dan chat pribadi sales. Calon pembeli sulit membandingkan model, dan tim sales tidak punya catatan leads yang rapi untuk ditindaklanjuti.",
      solution: [
        "Katalog model lengkap dengan spesifikasi, galeri, dan simulasi harga.",
        "Form booking test drive dan servis yang langsung masuk ke dashboard sales.",
        "Dashboard lead tracking: status tiap calon pembeli, sumber kunjungan, dan PIC sales.",
        "Halaman promo yang bisa diperbarui tim marketing tanpa bantuan developer.",
      ],
      results: [
        { value: "3×", label: "lebih banyak booking test drive" },
        { value: "< 2 dtk", label: "waktu muat halaman utama" },
        { value: "100%", label: "leads tercatat di satu dashboard" },
      ],
    },
  },
  {
    name: "HRIS (Human Resource Information System) Application",
    category: "Web Application",
    year: "2026",
    description:
      "Sistem HRIS internal untuk absensi pegawai, manajemen shift dan cuti, hingga rekap laporan karyawan dalam satu dashboard terpusat.",
    tags: ["React", "Laravel", "MySQL"],
    image: "work/hris.webp",
    github: "",
    live: "",
    // Modul diambil dari tampilan aplikasi. Tambahkan client, duration, dan
    // results kalau datanya sudah ada; bagian yang kosong tidak ditampilkan.
    caseStudy: {
      scope: "Desain UI, frontend, backend, dashboard HR",
      challenge:
        "Sistem ini dipakai oleh satu orang HR di setiap perusahaan yang ia pegang. Sebelumnya absensi, jadwal shift, dan pengajuan cuti dicatat terpisah, jadi ia harus mencocokkan data satu per satu setiap kali menyusun rekap dan menghitung gaji.",
      solution: [
        "Absensi karyawan dengan penanda lokasi GPS palsu dan rekap otomatis.",
        "Pengaturan shift kerja karyawan.",
        "Pengajuan cuti dan izin dari akun karyawan, dengan persetujuan HR di sistem.",
        "Payroll dan slip gaji yang bisa dibuka langsung oleh karyawan.",
        "Dashboard berisi jumlah tenaga kerja, kehadiran hari ini, kontrak yang akan berakhir, dan biaya kompensasi.",
      ],
    },
  },
  {
    name: "Sobat Edukasi",
    category: "Web Application",
    year: "2026",
    description:
      "Website untuk menguji kemampuan menghadapi Tes CPNS dengan latihan soal TWK, TIU, TKP menggunakan sistem CAT/CBT yang mirip ujian sesungguhnya.",
    tags: ["React", "Go", "PostgreSQL"],
    image: "work/cpns.webp",
    github: "",
    live: "",
    caseStudy: {
      // DATA CONTOH — ganti dengan cerita & angka proyek yang sebenarnya.
      client: "Sobat Edukasi",
      duration: "8 minggu",
      scope: "Desain UI, frontend, backend, sistem ujian CAT",
      challenge:
        "Peserta latihan CPNS butuh simulasi yang terasa seperti ujian asli: waktu berjalan, navigasi soal, dan penilaian TWK, TIU, TKP yang berbeda bobotnya. Latihan lewat PDF dan grup chat tidak bisa memberi pengalaman itu.",
      solution: [
        "Mesin ujian CAT dengan timer, penanda ragu-ragu, dan navigasi nomor soal.",
        "Penilaian otomatis sesuai passing grade tiap subtes, lengkap dengan pembahasan.",
        "Riwayat skor dan grafik perkembangan untuk setiap peserta.",
        "Panel admin untuk mengelola bank soal dan paket tryout.",
      ],
      results: [
        { value: "1.000+", label: "sesi tryout dikerjakan" },
        { value: "99,9%", label: "uptime saat tryout serentak" },
        { value: "4,8/5", label: "rating kepuasan peserta" },
      ],
    },
  },
  {
    name: "HIMASTAT (Himpunan Mahasiswa Statistika)",
    category: "Web Application",
    year: "2025",
    description:
      "Pusat informasi dan layanan akademik untuk mahasiswa jurusan Statistika.",
    tags: ["React", "Laravel", "MySQL"],
    image: "work/himastat.webp",
    github: "",
    live: "",
    caseStudy: {
      // DATA CONTOH — ganti dengan cerita & angka proyek yang sebenarnya.
      client: "HIMASTAT FMIPA Unhas",
      duration: "5 minggu",
      scope: "Desain UI, frontend, backend, CMS",
      challenge:
        "Pengumuman, agenda, dan layanan akademik himpunan tersebar di beberapa akun media sosial. Setiap pergantian pengurus, informasi lama hilang dan mahasiswa baru kesulitan mencari rujukan.",
      solution: [
        "Pusat informasi: berita, agenda kegiatan, dan profil kepengurusan.",
        "Halaman layanan akademik dan arsip dokumen yang mudah dicari.",
        "CMS sederhana supaya pengurus baru bisa memperbarui konten sendiri.",
      ],
      results: [
        { value: "1 tempat", label: "untuk semua informasi himpunan" },
        {
          value: "0",
          label: "ketergantungan ke developer untuk update konten",
        },
      ],
    },
  },
  {
    name: "Kupliq Cafe",
    category: "Web Application",
    year: "2025",
    description: "Website untuk menampilkan menu dan layanan kafe Kupliq.",
    tags: ["React", "Go", "PostgreSQL"],
    image: "work/kupliq.webp",
    github: "",
    live: "",
    caseStudy: {
      // DATA CONTOH — ganti dengan cerita & angka proyek yang sebenarnya.
      client: "Kupliq Cafe",
      duration: "2 minggu",
      scope: "Desain UI, frontend, menu digital",
      challenge:
        "Menu dan harga hanya tersedia di papan kasir dan unggahan Instagram yang cepat tenggelam. Pelanggan sering menanyakan menu terbaru, jam buka, dan lokasi lewat DM, sementara pemilik kesulitan memperbarui menu saat harga atau stok berubah.",
      solution: [
        "Menu digital lengkap dengan foto, harga, dan kategori minuman & makanan.",
        "QR code di meja yang langsung membuka menu dari HP pelanggan.",
        "Info jam buka, lokasi Google Maps, dan tombol reservasi via WhatsApp.",
        "Panel sederhana untuk mengubah harga dan menandai menu yang habis.",
      ],
      results: [
        { value: "−60%", label: "pertanyaan berulang lewat DM" },
        { value: "< 1 dtk", label: "menu terbuka setelah scan QR" },
        { value: "5 menit", label: "untuk memperbarui menu & harga" },
      ],
    },
  },
  {
    name: "ATAYA SHOP",
    category: "Web Application",
    year: "2025",
    description:
      "Toko online Ataya Shop dengan payment gateway, manajemen karyawan, dan manajemen inventaris.",
    tags: ["Laravel", "Livewire", "MySQL", "AWS"],
    image: "work/ataya.webp",
    github: "",
    live: "",
  },
  {
    name: "RAHABOX",
    category: "Android Application",
    year: "2026",
    description:
      "Aplikasi streaming drama pendek dengan pemutar video per episode, langganan VIP, sistem Koin Emas dan Perak, program referral, serta notifikasi film terbaru. Terintegrasi dengan pembayaran Google Play dan iklan AdMob.",
    tags: ["React Native", "Expo", "TypeScript", "NativeWind", "Firebase"],
    image: "work/Rahabox.webp",
    github: "",
    live: "https://play.google.com/store/apps/details?id=com.rahabox.mobile",
  },
];

/*
 * ── KLIEN & TESTIMONI ────────────────────────────────────────────────────────
 * logos  → file di public/Logo/ (WebP, ruang kosong di sekelilingnya dipotong).
 *          `scale` opsional untuk menyamakan ukuran visual logo (default 1).
 * testimonials → CONTOH SAJA. Ganti dengan kutipan asli dari klien
 *          (dengan izin mereka) sebelum website dirilis.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const clients = {
  logos: [
    { name: "Geely Makassar", src: "Logo/geely.webp" },
    { name: "Sobat Edukasi", src: "Logo/sobat.webp" },
    { name: "HIMASTAT FMIPA Unhas", src: "Logo/himastat.webp" },
    { name: "Ataya Shop", src: "Logo/ataya.webp" },
    { name: "Kupliq Cafe", src: "Logo/kupliq.webp", scale: 1.25 },
    { name: "PT Pusat Raya Kreatif", src: "Logo/pusatrayakreatif.webp" },
  ],
  testimonials: [
    {
      quote:
        "Website baru membuat calon pembeli bisa melihat unit dan booking test drive langsung. Tim sales jadi lebih mudah menindaklanjuti leads.",
      company: "Geely Makassar",
      logo: "Logo/geely.webp",
    },
    {
      quote:
        "Sistem CAT-nya terasa seperti ujian sungguhan. Prosesnya rapi, demo rutin, dan setiap masukan kami cepat dikerjakan.",
      company: "Sobat Edukasi",
      logo: "Logo/sobat.webp",
    },
    {
      quote:
        "Informasi himpunan sekarang terpusat di satu tempat. Pengurus baru pun bisa memperbarui konten tanpa kesulitan.",
      company: "HIMASTAT FMIPA Unhas",
      logo: "Logo/himastat.webp",
    },
    {
      quote:
        "Toko online kami lebih efisien dan mempermudah proses penjualan. Pengerjaannya tepat waktu.",
      company: "Ataya Shop",
      logo: "Logo/ataya.webp",
    },
    {
      quote:
        "Pelanggan tinggal scan QR di meja untuk lihat menu, dan kami bisa ganti harga sendiri kapan saja. DM yang tanya menu jadi jauh berkurang.",
      company: "Kupliq Cafe",
      logo: "Logo/kupliq.webp",
    },
    {
      quote:
        "Aplikasinya stabil dan pembayaran lewat Google Play berjalan lancar. Fitur koin dan referral membantu kami menjaga pengguna tetap aktif.",
      company: "PT Pusat Raya Kreatif",
      logo: "Logo/pusatrayakreatif.webp",
    },
  ],
};

export const process = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Kami dengarkan masalahnya dulu, lalu susun ruang lingkup dan prioritas bersama.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Kami membuat wireframe dan prototipe supaya Anda bisa menilai arahnya sebelum coding dimulai.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Kami mengerjakan proyek secara bertahap dan menunjukkan demonya secara berkala.",
  },
  {
    step: "04",
    title: "Launch",
    description:
      "Kami merilis ke produksi, memantau hasilnya, dan menyediakan dukungan lanjutan.",
  },
];

export const pricing = {
  trust: {
    // Jumlah dan nama klien diambil dari clients.logos supaya selalu sama.
    value: String(clients.logos.length),
    label: "perusahaan & organisasi",
    headline: `${clients.logos.length} perusahaan dan organisasi sudah memakai jasa kami.`,
    description:
      "Klien kami antara lain dealer mobil, kafe, toko online, dan organisasi kampus.",
  },
  title: "Custom Web & System Development",
  scope:
    "Aplikasi web internal, HRIS, sistem ujian CAT/CBT, digital showroom dan lead tracking, serta company profile dan landing page custom.",
  // Pilihan di panel "Pilih kebutuhan". Harga sengaja tidak ditampilkan:
  // pilihan pengunjung dikirim lewat WhatsApp, lalu tim membalas penawaran.
  projectTypes: [
    "Landing Page",
    "Company Profile",
    "Toko Online",
    "Web App Custom",
    "Aplikasi Mobile",
    "Belum yakin",
  ],
  features: [
    "Kelola konten sendiri (CMS)",
    "Katalog produk / menu",
    "Booking & reservasi",
    "Pembayaran online",
    "Login & akun pengguna",
    "Dashboard admin",
    "Laporan & grafik data",
    "Integrasi API / sistem lain",
  ],
  included: [
    "Desain custom, bukan template",
    "Responsif di HP, tablet, dan desktop",
    "Bantuan deployment sampai online",
  ],
  terms: [
    "Estimasi biaya tertulis sesuai ruang lingkup",
    "Pembayaran bertahap dengan DP di awal",
  ],
};

/*
 * ── FAQ ──────────────────────────────────────────────────────────────────────
 * Urutan di array = urutan tampil. Jawaban yang menyebut kebijakan (revisi,
 * pembayaran, garansi) perlu disesuaikan dengan cara kerja tim yang sebenarnya.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const faq = [
  {
    question: "Berapa lama proses pembuatan website?",
    answer:
      "Website profil atau landing page custom biasanya selesai dalam 1 sampai 2 minggu. Web app custom rata-rata 4 sampai 8 minggu, tergantung jumlah fitur dan kesiapan materi dari Anda. Jadwal pastinya kita sepakati di tahap discovery.",
  },
  {
    question:
      "Apakah ASCEN LABS juga mengerjakan landing page atau company profile?",
    answer:
      "Ya. Kami mengerjakan landing page dan company profile sebagai proyek custom, bukan dari template. Ruang lingkup, desain, dan estimasi biayanya kami sesuaikan dengan kebutuhan branding dan bisnis Anda.",
  },
  {
    question: "Berapa biaya pembuatan website?",
    answer:
      "Tergantung fitur yang Anda inginkan. Kami menghitungnya dari jumlah halaman, fitur, integrasi, dan kompleksitas data. Setelah diskusi awal, kami mengirim rincian fitur dan estimasi biaya tertulis sebelum mulai mengerjakan.",
  },
  {
    question: "Bagaimana sistem pembayarannya?",
    answer:
      "Pembayaran dibagi bertahap: uang muka di awal proyek, lalu pelunasan setelah website selesai dan Anda setujui sebelum rilis. Untuk proyek besar, termin bisa disesuaikan dengan milestone pengerjaan.",
  },
  {
    question: "Apakah saya bisa minta revisi?",
    answer:
      "Bisa. Kami menunjukkan desain dan demo secara berkala supaya Anda bisa memberi masukan sejak awal. Harga sudah termasuk revisi selama masih dalam ruang lingkup yang disepakati.",
  },
  {
    question: "Saya belum punya desain atau konten, apakah tetap bisa?",
    answer:
      "Tentu. Kami bantu menyusun struktur halaman, wireframe, dan desain dari nol. Untuk konten seperti teks dan foto, kami beri panduan apa saja yang perlu disiapkan.",
  },
  {
    question: "Apakah ada dukungan setelah website rilis?",
    answer:
      "Ada. Kami bantu proses deployment dan memantau website setelah rilis. Untuk perbaikan, pembaruan fitur, atau pemeliharaan rutin, kami sediakan dukungan lanjutan yang bisa dibicarakan sesuai kebutuhan.",
  },
];

export const contact = {
  email: "ascen.labs@gmail.com",
  // Dipakai oleh semua tombol & link WhatsApp di website.
  whatsapp: "6287716663695",
  whatsappLabel: "+62 877 1666 3695",
  // Contact person kedua — hanya tampil di daftar link section Kontak.
  // Kosong → link disembunyikan.
  whatsapp2: "",
  whatsapp2Label: "",
  // Tanpa "https://", mis. "instagram.com/ascenlabs". Kosong → link disembunyikan.
  instagram: "www.instagram.com/ascenlab.site",
  tiktok: "www.tiktok.com/@ascenlab.site",
  github: "",
  linkedin: "",
};
