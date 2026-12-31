import { t } from "../i18n";

/*
 * ── DUA BAHASA ───────────────────────────────────────────────────────────────
 * Tulis teks berdampingan: t("teks Indonesia", "English text").
 * Teks yang sama di kedua bahasa (nama klien, stack, tahun) ditulis biasa.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const brand = {
  name: "ASCEN LABS",
  shortName: "Ascen",
  tagline: "Digital product studio",
  headline: [
    t("Kami bangun", "We build"),
    t("produk digital", "digital products"),
  ],
  subheadline: t(
    "Studio yang mengerjakan web, API, dan antarmuka dari sketsa awal sampai rilis ke produksi.",
    "A studio that builds websites, APIs, and interfaces, from first sketch to production release."
  ),
  location: "Makassar, Indonesia",
};

export const about = {
  paragraphs: [
    t(
      "ASCEN LABS adalah studio produk digital di Makassar. Tim kami kecil, jadi Anda bicara langsung dengan orang yang mendesain dan menulis kodenya.",
      "ASCEN LABS is a digital product studio in Makassar. We're a small team, so you talk directly to the people who design and code your product."
    ),
    t(
      "Kami mengerjakan proyek dari riset dan wireframe sampai deployment, lalu membantu pemeliharaannya setelah rilis.",
      "We take projects from research and wireframes through to deployment, then help maintain them after launch."
    ),
    t(
      "Selama pengerjaan, kami menunjukkan demo secara berkala supaya Anda bisa memberi masukan sebelum proyek selesai.",
      "Along the way, we show you demos regularly so you can give feedback before the project is finished."
    ),
  ],
  stats: [
    { label: t("Berdiri sejak", "Founded in"), value: "2023" },
    {
      label: t("Rata-rata rilis", "Average time to launch"),
      value: t("4-8 minggu", "4-8 weeks"),
    },
    { label: t("Basis", "Based in"), value: "Makassar, ID" },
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
    bio: t(
      "Memegang arsitektur dan backend, memastikan setiap rilis stabil di produksi.",
      "Owns the architecture and backend, and makes sure every release is stable in production."
    ),
    photo: "",
    links: { github: "", linkedin: "" },
  },
  {
    name: "Nama Anggota",
    role: "Frontend Engineer",
    bio: t(
      "Menerjemahkan desain jadi antarmuka yang cepat, rapi, dan responsif.",
      "Turns designs into interfaces that are fast, polished, and responsive."
    ),
    photo: "",
    links: { github: "", linkedin: "" },
  },
  {
    name: "Nama Anggota",
    role: "Product Designer",
    bio: t(
      "Riset ringan, wireframe, sampai design system yang siap dipakai developer.",
      "Light research, wireframes, and design systems that are ready for developers to use."
    ),
    photo: "",
    links: { linkedin: "" },
  },
  {
    name: "Nama Anggota",
    role: "Backend Engineer",
    bio: t(
      "Merancang API dan database yang aman, terdokumentasi, dan mudah dikembangkan.",
      "Designs APIs and databases that are secure, documented, and easy to extend."
    ),
    photo: "",
    links: { github: "", linkedin: "" },
  },
];

/*
 * ── LAYANAN ──────────────────────────────────────────────────────────────────
 * description → manfaat untuk pemilik bisnis, tanpa istilah teknis.
 * tags        → contoh hasil yang didapat klien.
 * tech        → istilah teknis, tampil kecil di bagian bawah kartu.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const services = [
  {
    id: "01",
    title: "Web Application",
    description: t(
      "Website dan sistem bisnis yang cepat dibuka, baik di HP maupun laptop. Teknologinya kami pilih sesuai kebutuhan dan skala proyek Anda.",
      "Websites and business systems that load fast on phones and laptops. We choose the technology to fit your project's needs and scale."
    ),
    tags: [
      t("Company profile", "Company website"),
      t("Toko online", "Online store"),
      t("Sistem internal", "Internal system"),
    ],
    tech: ["React", "Laravel", "Livewire", "Go"],
  },
  {
    id: "02",
    title: "Mobile App",
    description: t(
      "Aplikasi Android untuk pelanggan atau tim Anda. Kami kerjakan sampai terbit di Google Play.",
      "Android apps for your customers or your team. We handle everything through to release on Google Play."
    ),
    tags: [
      t("Aplikasi Android", "Android app"),
      t("Rilis ke Google Play", "Google Play release"),
    ],
    tech: ["React Native", "Expo", "Firebase"],
  },
  {
    id: "03",
    title: "Backend & API",
    description: t(
      "Website, aplikasi, dan sistem lain yang Anda pakai saling terhubung otomatis, dengan data yang tersimpan aman di satu tempat.",
      "Your website, app, and other systems connect automatically, with data stored securely in one place."
    ),
    tags: [
      t("Integrasi sistem", "System integration"),
      t("Pembayaran online", "Online payments"),
      t("Data terpusat", "Centralized data"),
    ],
    tech: ["REST API", "PostgreSQL", "MySQL", t("Dokumentasi API", "API docs")],
  },
  {
    id: "04",
    title: "Product Design",
    description: t(
      "Rancangan tampilan yang bisa Anda nilai sebelum coding dimulai, jadi perubahan besar ketahuan lebih awal.",
      "Interface designs you can review before coding starts, so big changes come up early."
    ),
    tags: [
      t("Desain tampilan", "Interface design"),
      t("Prototipe", "Prototype"),
    ],
    tech: ["Wireframe", "Design system"],
  },
  {
    id: "05",
    title: "Infrastructure",
    description: t(
      "Rilis yang stabil dan mudah dipantau, supaya gangguan cepat diketahui setelah sistem berjalan.",
      "Stable releases that are easy to monitor, so problems are spotted quickly once your system is live."
    ),
    tags: [
      t("Setup server", "Server setup"),
      t("Pemantauan setelah rilis", "Post-launch monitoring"),
    ],
    tech: [t("Pipeline deployment", "Deployment pipeline"), "AWS"],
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
 *   client: "PT Nama Klien",          // opsional — tampil "Klien: ..." di kartu; isi
 *                                     //   kalau klien tidak terlihat dari nama proyek
 *   description: t("Satu-dua kalimat.", "One or two sentences."),
 *                                     // wajib — apa yang dibangun & untuk siapa
 *   tags: ["React", "Laravel"],       // wajib — stack utama, 2–4 item
 *   image: "/work/nama-file.png",     // opsional — taruh file di folder public/work/
 *                                     //   rasio ideal 16:10 (mis. 800×500 px)
 *                                     //   biarkan "" → tampil placeholder inisial
 *   github: "https://github.com/...", // opsional — hapus/kosongkan jika privat
 *   live: "https://...",              // opsional — hapus/kosongkan jika belum rilis
 *   caseStudy: { ... },               // wajib — isi tombol "Lihat studi kasus"
 * }
 *
 * caseStudy (lihat contoh di proyek Geely). client, duration, dan results
 * boleh dikosongkan; client yang kosong memakai client milik proyek:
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
    category: t(
      "Company Profile & Lead Tracking",
      "Company Website & Lead Tracking"
    ),
    year: "2026",
    description: t(
      "Showroom digital Geely Makassar untuk menampilkan informasi produk, mengumpulkan leads, mendukung penjualan, dan melayani aftersales.",
      "A digital showroom for Geely Makassar that presents product information, collects leads, supports sales, and handles aftersales service."
    ),
    tags: ["React", "Laravel", "MySQL"],
    image: "/work/geely.webp",
    github: "",
    live: "",
    caseStudy: {
      // DATA CONTOH — ganti dengan cerita & angka proyek yang sebenarnya.
      client: "Geely Ricklean Group Makassar",
      duration: t("6 minggu", "6 weeks"),
      scope: t(
        "Desain UI, frontend, backend, dashboard leads",
        "UI design, frontend, backend, leads dashboard"
      ),
      challenge: t(
        "Informasi unit, promo, dan jadwal test drive tersebar di media sosial dan chat pribadi sales. Calon pembeli sulit membandingkan model, dan tim sales tidak punya catatan leads yang rapi untuk ditindaklanjuti.",
        "Information on models, promos, and test drive schedules was scattered across social media and salespeople's private chats. Prospective buyers struggled to compare models, and the sales team had no organized lead records to follow up on."
      ),
      solution: [
        t(
          "Katalog model lengkap dengan spesifikasi, galeri, dan simulasi harga.",
          "Full model catalog with specifications, galleries, and price simulations."
        ),
        t(
          "Form booking test drive dan servis yang langsung masuk ke dashboard sales.",
          "Test drive and service booking forms that go straight to the sales dashboard."
        ),
        t(
          "Dashboard lead tracking: status tiap calon pembeli, sumber kunjungan, dan PIC sales.",
          "Lead tracking dashboard: each prospect's status, traffic source, and assigned salesperson."
        ),
        t(
          "Halaman promo yang bisa diperbarui tim marketing tanpa bantuan developer.",
          "Promo pages the marketing team can update without a developer."
        ),
      ],
      results: [
        {
          value: "3×",
          label: t(
            "lebih banyak booking test drive",
            "more test drive bookings"
          ),
        },
        {
          value: t("< 2 dtk", "< 2 s"),
          label: t("waktu muat halaman utama", "homepage load time"),
        },
        {
          value: "100%",
          label: t(
            "leads tercatat di satu dashboard",
            "of leads recorded in one dashboard"
          ),
        },
      ],
    },
  },
  {
    name: "HRIS (Human Resource Information System) Application",
    category: "Web Application",
    year: "2026",
    client: t(
      "Nama dirahasiakan (sistem internal klien)",
      "Name withheld (client's internal system)"
    ),
    description: t(
      "Sistem HRIS internal untuk absensi pegawai, manajemen shift dan cuti, hingga rekap laporan karyawan dalam satu dashboard terpusat.",
      "An internal HRIS for employee attendance, shift and leave management, and employee reports, all in one central dashboard."
    ),
    tags: ["React", "Laravel", "MySQL"],
    image: "/work/hris.webp",
    github: "",
    live: "",
    // Modul diambil dari tampilan aplikasi. Tambahkan client, duration, dan
    // results kalau datanya sudah ada; bagian yang kosong tidak ditampilkan.
    caseStudy: {
      scope: t(
        "Desain UI, frontend, backend, dashboard HR",
        "UI design, frontend, backend, HR dashboard"
      ),
      challenge: t(
        "Sistem ini dipakai oleh satu orang HR di setiap perusahaan yang ia pegang. Sebelumnya absensi, jadwal shift, dan pengajuan cuti dicatat terpisah, jadi ia harus mencocokkan data satu per satu setiap kali menyusun rekap dan menghitung gaji.",
        "The system is used by one HR person across every company they handle. Attendance, shift schedules, and leave requests used to be recorded separately, so they had to match the data entry by entry whenever they compiled reports and calculated payroll."
      ),
      solution: [
        t(
          "Absensi karyawan dengan penanda lokasi GPS palsu dan rekap otomatis.",
          "Employee attendance with fake GPS location flagging and automatic summaries."
        ),
        t("Pengaturan shift kerja karyawan.", "Employee shift scheduling."),
        t(
          "Pengajuan cuti dan izin dari akun karyawan, dengan persetujuan HR di sistem.",
          "Leave and time-off requests from employee accounts, with HR approval in the system."
        ),
        t(
          "Payroll dan slip gaji yang bisa dibuka langsung oleh karyawan.",
          "Payroll and payslips that employees can open themselves."
        ),
        t(
          "Dashboard berisi jumlah tenaga kerja, kehadiran hari ini, kontrak yang akan berakhir, dan biaya kompensasi.",
          "A dashboard showing headcount, today's attendance, contracts about to expire, and compensation costs."
        ),
      ],
    },
  },
  {
    name: "Sobat Edukasi",
    category: "Web Application",
    year: "2026",
    description: t(
      "Website untuk menguji kemampuan menghadapi Tes CPNS dengan latihan soal TWK, TIU, TKP menggunakan sistem CAT/CBT yang mirip ujian sesungguhnya.",
      "A practice site for Indonesia's civil service exam (CPNS), with TWK, TIU, and TKP questions on a CAT/CBT system that closely mirrors the real test."
    ),
    tags: ["React", "Go", "PostgreSQL"],
    image: "/work/cpns.webp",
    github: "",
    live: "https://www.sobat-edukasi.online",
    caseStudy: {
      // DATA CONTOH — ganti dengan cerita & angka proyek yang sebenarnya.
      client: "Sobat Edukasi",
      duration: t("8 minggu", "8 weeks"),
      scope: t(
        "Desain UI, frontend, backend, sistem ujian CAT",
        "UI design, frontend, backend, CAT exam system"
      ),
      challenge: t(
        "Peserta latihan CPNS butuh simulasi yang terasa seperti ujian asli: waktu berjalan, navigasi soal, dan penilaian TWK, TIU, TKP yang berbeda bobotnya. Latihan lewat PDF dan grup chat tidak bisa memberi pengalaman itu.",
        "CPNS candidates needed a simulation that feels like the real exam: a running timer, question navigation, and different scoring weights for TWK, TIU, and TKP. Practicing with PDFs and group chats couldn't give them that."
      ),
      solution: [
        t(
          "Mesin ujian CAT dengan timer, penanda ragu-ragu, dan navigasi nomor soal.",
          "CAT exam engine with a timer, flags for unsure answers, and question number navigation."
        ),
        t(
          "Penilaian otomatis sesuai passing grade tiap subtes, lengkap dengan pembahasan.",
          "Automatic scoring against each section's passing grade, with answer explanations."
        ),
        t(
          "Riwayat skor dan grafik perkembangan untuk setiap peserta.",
          "Score history and progress charts for every participant."
        ),
        t(
          "Panel admin untuk mengelola bank soal dan paket tryout.",
          "Admin panel for managing the question bank and practice test packages."
        ),
      ],
      results: [
        {
          value: t("1.000+", "1,000+"),
          label: t(
            "sesi tryout dikerjakan",
            "practice test sessions completed"
          ),
        },
        {
          value: t("99,9%", "99.9%"),
          label: t(
            "uptime saat tryout serentak",
            "uptime during simultaneous practice tests"
          ),
        },
        {
          value: t("4,8/5", "4.8/5"),
          label: t(
            "rating kepuasan peserta",
            "participant satisfaction rating"
          ),
        },
      ],
    },
  },
  {
    name: t(
      "HIMASTAT (Himpunan Mahasiswa Statistika)",
      "HIMASTAT (Statistics Student Association)"
    ),
    category: "Web Application",
    year: "2025",
    description: t(
      "Pusat informasi dan layanan akademik untuk mahasiswa jurusan Statistika.",
      "An information hub and academic services site for Statistics students."
    ),
    tags: ["React", "Laravel", "MySQL"],
    image: "/work/himastat.webp",
    github: "",
    live: "",
    caseStudy: {
      // DATA CONTOH — ganti dengan cerita & angka proyek yang sebenarnya.
      client: "HIMASTAT FMIPA Unhas",
      duration: t("5 minggu", "5 weeks"),
      scope: t(
        "Desain UI, frontend, backend, CMS",
        "UI design, frontend, backend, CMS"
      ),
      challenge: t(
        "Pengumuman, agenda, dan layanan akademik himpunan tersebar di beberapa akun media sosial. Setiap pergantian pengurus, informasi lama hilang dan mahasiswa baru kesulitan mencari rujukan.",
        "The association's announcements, events, and academic services were spread across several social media accounts. Every time the committee changed, older information was lost and new students struggled to find a reliable reference."
      ),
      solution: [
        t(
          "Pusat informasi: berita, agenda kegiatan, dan profil kepengurusan.",
          "Information hub: news, events, and committee profiles."
        ),
        t(
          "Halaman layanan akademik dan arsip dokumen yang mudah dicari.",
          "Academic services pages and a document archive that is easy to search."
        ),
        t(
          "CMS sederhana supaya pengurus baru bisa memperbarui konten sendiri.",
          "A simple CMS so new committee members can update content themselves."
        ),
      ],
      results: [
        {
          value: t("1 tempat", "1 place"),
          label: t(
            "untuk semua informasi himpunan",
            "for all association information"
          ),
        },
        {
          value: "0",
          label: t(
            "ketergantungan ke developer untuk update konten",
            "reliance on developers for content updates"
          ),
        },
      ],
    },
  },
  {
    name: "Kupliq Cafe",
    category: "Web Application",
    year: "2025",
    description: t(
      "Website untuk menampilkan menu dan layanan kafe Kupliq.",
      "A website showcasing the menu and services of Kupliq cafe."
    ),
    tags: ["React", "Go", "PostgreSQL"],
    image: "/work/kupliq.webp",
    github: "",
    live: "",
    caseStudy: {
      // DATA CONTOH — ganti dengan cerita & angka proyek yang sebenarnya.
      client: "Kupliq Cafe",
      duration: t("2 minggu", "2 weeks"),
      scope: t(
        "Desain UI, frontend, menu digital",
        "UI design, frontend, digital menu"
      ),
      challenge: t(
        "Menu dan harga hanya tersedia di papan kasir dan unggahan Instagram yang cepat tenggelam. Pelanggan sering menanyakan menu terbaru, jam buka, dan lokasi lewat DM, sementara pemilik kesulitan memperbarui menu saat harga atau stok berubah.",
        "The menu and prices were only available on the cashier's board and in Instagram posts that quickly got buried. Customers often asked about the latest menu, opening hours, and location by DM, while the owner struggled to update the menu when prices or stock changed."
      ),
      solution: [
        t(
          "Menu digital lengkap dengan foto, harga, dan kategori minuman & makanan.",
          "Full digital menu with photos, prices, and drink and food categories."
        ),
        t(
          "QR code di meja yang langsung membuka menu dari HP pelanggan.",
          "QR codes on the tables that open the menu right on customers' phones."
        ),
        t(
          "Info jam buka, lokasi Google Maps, dan tombol reservasi via WhatsApp.",
          "Opening hours, Google Maps location, and a WhatsApp reservation button."
        ),
        t(
          "Panel sederhana untuk mengubah harga dan menandai menu yang habis.",
          "A simple panel for changing prices and marking items as sold out."
        ),
      ],
      results: [
        {
          value: "−60%",
          label: t("pertanyaan berulang lewat DM", "repeat questions by DM"),
        },
        {
          value: t("< 1 dtk", "< 1 s"),
          label: t(
            "menu terbuka setelah scan QR",
            "to open the menu after scanning the QR code"
          ),
        },
        {
          value: t("5 menit", "5 minutes"),
          label: t(
            "untuk memperbarui menu & harga",
            "to update the menu and prices"
          ),
        },
      ],
    },
  },
  {
    name: "ATAYA SHOP",
    category: "Web Application",
    year: "2025",
    description: t(
      "Toko online Ataya Shop dengan payment gateway, manajemen karyawan, dan manajemen inventaris.",
      "An online store for Ataya Shop with a payment gateway, employee management, and inventory management."
    ),
    tags: ["Laravel", "Livewire", "MySQL", "AWS"],
    image: "/work/ataya.webp",
    github: "",
    live: "",
    // Modul diambil dari tampilan aplikasi. Tambahkan duration dan results
    // kalau datanya sudah ada; bagian yang kosong tidak ditampilkan.
    caseStudy: {
      client: "Ataya Shop",
      scope: t(
        "Toko online, kasir, stok, dan absensi karyawan",
        "Online store, point of sale, stock, and employee attendance"
      ),
      challenge: t(
        "Ataya Shop menjual hijab dan pakaian. Toko ini membutuhkan penjualan online, kasir, stok, dan absensi karyawan yang berjalan di satu sistem, supaya pemilik bisa memantau semuanya dari satu tempat.",
        "Ataya Shop sells hijabs and clothing. The store needed online sales, the cashier, stock, and employee attendance to run in one system, so the owner could keep track of everything in one place."
      ),
      solution: [
        t(
          "Toko online dengan pembayaran lewat payment gateway.",
          "An online store with payments through a payment gateway."
        ),
        t(
          "Kasir dan daftar order untuk mencatat setiap transaksi.",
          "A point of sale and order list that record every transaction."
        ),
        t(
          "Pengelolaan produk, kategori, stok, dan supplier.",
          "Product, category, stock, and supplier management."
        ),
        t("Absensi karyawan.", "Employee attendance."),
        t(
          "Beranda berisi total transaksi, pemasukan, kehadiran karyawan, dan stok produk.",
          "A home dashboard showing total transactions, revenue, employee attendance, and product stock."
        ),
      ],
    },
  },
  {
    name: "RAHABOX",
    category: "Android Application",
    year: "2026",
    client: "PT Pusat Karya Kreatif",
    description: t(
      "Aplikasi streaming drama pendek dengan pemutar video per episode, langganan VIP, sistem Koin Emas dan Perak, program referral, serta notifikasi film terbaru. Terintegrasi dengan pembayaran Google Play dan iklan AdMob.",
      "A short drama streaming app with an episode-based video player, VIP subscriptions, a Gold and Silver Coin system, a referral program, and new release notifications. Integrated with Google Play payments and AdMob ads."
    ),
    tags: ["React Native", "Expo", "TypeScript", "NativeWind", "Firebase"],
    image: "/work/Rahabox.webp",
    github: "",
    live: "https://play.google.com/store/apps/details?id=com.rahabox.mobile",
    // Fitur diambil dari aplikasinya. Tambahkan duration dan results kalau
    // datanya sudah ada; bagian yang kosong tidak ditampilkan.
    caseStudy: {
      scope: t(
        "Aplikasi Android, pembayaran, iklan, rilis ke Google Play",
        "Android app, payments, ads, Google Play release"
      ),
      challenge: t(
        "PT Pusat Karya Kreatif membutuhkan aplikasi Android sendiri untuk menayangkan drama pendek per episode, dengan pendapatan dari langganan, koin, dan iklan dalam satu aplikasi.",
        "PT Pusat Karya Kreatif needed its own Android app for streaming short dramas by episode, with revenue from subscriptions, coins, and ads in a single app."
      ),
      solution: [
        t(
          "Pemutar video per episode, lengkap dengan pencarian judul dan genre.",
          "An episode-based video player, with search by title and genre."
        ),
        t(
          "Langganan VIP dan isi ulang koin lewat pembayaran Google Play.",
          "VIP subscriptions and coin top-ups through Google Play payments."
        ),
        t(
          "Sistem Koin Emas dan Perak serta program referral.",
          "A Gold and Silver Coin system and a referral program."
        ),
        t(
          "Iklan AdMob sebagai sumber pendapatan tambahan.",
          "AdMob ads as an additional revenue source."
        ),
        t(
          "Notifikasi saat ada film terbaru.",
          "Notifications when new titles are released."
        ),
      ],
    },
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
    { name: "Geely Makassar", src: "/Logo/geely.webp" },
    { name: "Sobat Edukasi", src: "/Logo/sobat.webp" },
    { name: "HIMASTAT FMIPA Unhas", src: "/Logo/himastat.webp" },
    { name: "Ataya Shop", src: "/Logo/ataya.webp" },
    { name: "Kupliq Cafe", src: "/Logo/kupliq.webp", scale: 1.25 },
    { name: "PT Pusat Karya Kreatif", src: "/Logo/pusatrayakreatif.webp" },
  ],
  testimonials: [
    {
      quote: t(
        "Website baru membuat calon pembeli bisa melihat unit dan booking test drive langsung. Tim sales jadi lebih mudah menindaklanjuti leads.",
        "With the new website, prospective buyers can browse models and book a test drive right away. It's now easier for our sales team to follow up on leads."
      ),
      company: "Geely Makassar",
      logo: "/Logo/geely.webp",
    },
    {
      quote: t(
        "Sistem CAT-nya terasa seperti ujian sungguhan. Prosesnya rapi, demo rutin, dan setiap masukan kami cepat dikerjakan.",
        "The CAT system feels like the real exam. The process was well organized, with regular demos, and all our feedback was handled quickly."
      ),
      company: "Sobat Edukasi",
      logo: "/Logo/sobat.webp",
    },
    {
      quote: t(
        "Informasi himpunan sekarang terpusat di satu tempat. Pengurus baru pun bisa memperbarui konten tanpa kesulitan.",
        "Our association's information is now all in one place. Even new committee members can update the content without difficulty."
      ),
      company: "HIMASTAT FMIPA Unhas",
      logo: "/Logo/himastat.webp",
    },
    {
      quote: t(
        "Toko online kami lebih efisien dan mempermudah proses penjualan. Pengerjaannya tepat waktu.",
        "Our online store is more efficient and makes the sales process easier. The work was delivered on time."
      ),
      company: "Ataya Shop",
      logo: "/Logo/ataya.webp",
    },
    {
      quote: t(
        "Pelanggan tinggal scan QR di meja untuk lihat menu, dan kami bisa ganti harga sendiri kapan saja. DM yang tanya menu jadi jauh berkurang.",
        "Customers just scan the QR code at their table to see the menu, and we can change prices ourselves anytime. We get far fewer DMs asking about the menu."
      ),
      company: "Kupliq Cafe",
      logo: "/Logo/kupliq.webp",
    },
    {
      quote: t(
        "Aplikasinya stabil dan pembayaran lewat Google Play berjalan lancar. Fitur koin dan referral membantu kami menjaga pengguna tetap aktif.",
        "The app is stable and payments through Google Play run smoothly. The coin and referral features help us keep users active."
      ),
      company: "PT Pusat Karya Kreatif",
      logo: "/Logo/pusatrayakreatif.webp",
    },
  ],
};

export const process = [
  {
    step: "01",
    title: "Discovery",
    description: t(
      "Kami dengarkan masalahnya dulu, lalu susun ruang lingkup dan prioritas bersama.",
      "We listen to the problem first, then define the scope and priorities together."
    ),
  },
  {
    step: "02",
    title: "Design",
    description: t(
      "Kami membuat wireframe dan prototipe supaya Anda bisa menilai arahnya sebelum coding dimulai.",
      "We create wireframes and prototypes so you can judge the direction before coding starts."
    ),
  },
  {
    step: "03",
    title: "Build",
    description: t(
      "Kami mengerjakan proyek secara bertahap dan menunjukkan demonya secara berkala.",
      "We build the project in stages and show you demos regularly."
    ),
  },
  {
    step: "04",
    title: "Launch",
    description: t(
      "Kami merilis ke produksi, memantau hasilnya, dan menyediakan dukungan lanjutan.",
      "We release to production, monitor the results, and provide ongoing support."
    ),
  },
];

export const pricing = {
  // Jaminan transaksi. Samakan dengan jawaban FAQ soal pembayaran & revisi.
  assurances: [
    {
      label: t("Termin", "Payment"),
      title: t("Bayar bertahap", "Pay in stages"),
      description: t(
        "DP di awal, pelunasan setelah hasilnya Anda setujui. Untuk proyek besar, termin bisa mengikuti milestone.",
        "A deposit upfront, then the balance once you approve the result. Larger projects can follow milestones."
      ),
    },
    {
      label: t("Revisi", "Revisions"),
      title: t("Revisi sudah termasuk", "Revisions included"),
      description: t(
        "Tidak ada biaya tambahan selama revisinya masih dalam ruang lingkup yang disepakati.",
        "There is no extra charge as long as revisions stay within the agreed scope."
      ),
    },
    {
      label: t("Kontrak", "Contract"),
      title: t("Tertulis sebelum mulai", "In writing before we start"),
      description: t(
        "Ruang lingkup, jadwal, biaya, dan ketentuan revisi tercantum di kontrak yang disepakati bersama.",
        "Scope, schedule, cost, and revision terms are set out in a contract we both agree to."
      ),
    },
  ],
  title: "Custom Web & System Development",
  scope: t(
    "Aplikasi web internal, HRIS, sistem ujian CAT/CBT, digital showroom dan lead tracking, serta company profile dan landing page custom.",
    "Internal web apps, HRIS, CAT/CBT exam systems, digital showrooms and lead tracking, plus custom company websites and landing pages."
  ),
  // Pilihan di panel "Pilih kebutuhan". Harga sengaja tidak ditampilkan:
  // pilihan pengunjung dikirim lewat WhatsApp, lalu tim membalas penawaran.
  projectTypes: [
    "Landing Page",
    t("Company Profile", "Company Website"),
    t("Toko Online", "Online Store"),
    t("Web App Custom", "Custom Web App"),
    t("Aplikasi Mobile", "Mobile App"),
    t("Belum yakin", "Not sure yet"),
  ],
  features: [
    t("Kelola konten sendiri (CMS)", "Self-managed content (CMS)"),
    t("Katalog produk / menu", "Product catalog / menu"),
    t("Booking & reservasi", "Booking & reservations"),
    t("Pembayaran online", "Online payments"),
    t("Login & akun pengguna", "Login & user accounts"),
    t("Dashboard admin", "Admin dashboard"),
    t("Laporan & grafik data", "Reports & data charts"),
    t("Integrasi API / sistem lain", "API / other system integrations"),
  ],
  included: [
    t("Desain custom, bukan template", "Custom design, not a template"),
    t(
      "Responsif di HP, tablet, dan desktop",
      "Responsive on phone, tablet, and desktop"
    ),
    t(
      "Bantuan deployment sampai online",
      "Deployment help until you're online"
    ),
  ],
  terms: [
    t(
      "Estimasi biaya tertulis sesuai ruang lingkup",
      "Written cost estimate based on scope"
    ),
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
    question: t(
      "Berapa lama proses pembuatan website?",
      "How long does it take to build a website?"
    ),
    answer: t(
      "Website profil atau landing page custom biasanya selesai dalam 1 sampai 2 minggu. Web app custom rata-rata 4 sampai 8 minggu, tergantung jumlah fitur dan kesiapan materi dari Anda. Jadwal pastinya kita sepakati di tahap discovery.",
      "A custom company website or landing page usually takes 1 to 2 weeks. Custom web apps take 4 to 8 weeks on average, depending on the number of features and how ready your content is. We agree on the exact schedule during discovery."
    ),
  },
  {
    question: t(
      "Apakah ASCEN LABS juga mengerjakan landing page atau company profile?",
      "Does ASCEN LABS also build landing pages or company websites?"
    ),
    answer: t(
      "Ya. Kami mengerjakan landing page dan company profile sebagai proyek custom, bukan dari template. Ruang lingkup, desain, dan estimasi biayanya kami sesuaikan dengan kebutuhan branding dan bisnis Anda.",
      "Yes. We build landing pages and company websites as custom projects, not from templates. We tailor the scope, design, and cost estimate to your branding and business needs."
    ),
  },
  {
    question: t(
      "Berapa biaya pembuatan website?",
      "How much does a website cost?"
    ),
    answer: t(
      "Tergantung fitur yang Anda inginkan. Kami menghitungnya dari jumlah halaman, fitur, integrasi, dan kompleksitas data. Setelah diskusi awal, kami mengirim rincian fitur dan estimasi biaya tertulis sebelum mulai mengerjakan.",
      "It depends on the features you want. We base the cost on the number of pages, features, integrations, and data complexity. After an initial discussion, we send a feature breakdown and a written cost estimate before we start working."
    ),
  },
  {
    question: t("Bagaimana sistem pembayarannya?", "How do payments work?"),
    answer: t(
      "Pembayaran dibagi bertahap: uang muka di awal proyek, lalu pelunasan setelah website selesai dan Anda setujui sebelum rilis. Untuk proyek besar, termin bisa disesuaikan dengan milestone pengerjaan.",
      "Payments are split into stages: a deposit at the start of the project, then the balance once the website is finished and you have approved it, before launch. For larger projects, the payment schedule can follow project milestones."
    ),
  },
  {
    question: t("Apakah saya bisa minta revisi?", "Can I request revisions?"),
    answer: t(
      "Bisa. Kami menunjukkan desain dan demo secara berkala supaya Anda bisa memberi masukan sejak awal. Harga sudah termasuk revisi selama masih dalam ruang lingkup yang disepakati.",
      "Yes. We show you designs and demos regularly so you can give feedback early on. The price includes revisions as long as they stay within the agreed scope."
    ),
  },
  {
    question: t(
      "Saya belum punya desain atau konten, apakah tetap bisa?",
      "I don't have a design or content yet. Can you still help?"
    ),
    answer: t(
      "Tentu. Kami bantu menyusun struktur halaman, wireframe, dan desain dari nol. Untuk konten seperti teks dan foto, kami beri panduan apa saja yang perlu disiapkan.",
      "Of course. We help you put together the page structure, wireframes, and design from scratch. For content such as text and photos, we guide you on what to prepare."
    ),
  },
  {
    question: t(
      "Apakah ada dukungan setelah website rilis?",
      "Do you offer support after launch?"
    ),
    answer: t(
      "Ada. Kami bantu proses deployment dan memantau website setelah rilis. Untuk perbaikan, pembaruan fitur, atau pemeliharaan rutin, kami sediakan dukungan lanjutan yang bisa dibicarakan sesuai kebutuhan.",
      "Yes. We help with deployment and monitor the website after launch. For fixes, feature updates, or routine maintenance, we offer ongoing support that can be arranged to fit your needs."
    ),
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
