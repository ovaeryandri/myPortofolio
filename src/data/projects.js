export const profileData = {
    name: "Ova Eryandri, S.Tr.Kom",
    role: "Web Developer, App Developer & UI/UX Designer",
    tagline:
        "Membangun aplikasi web, aplikasi mobile, dan antarmuka modern yang rapi, fungsional, dan mudah digunakan.",
    location: "Kepulauan Bangka Belitung, Indonesia",
    email: "emailanda@contoh.com",
    github: "https://github.com/usernameanda",
    linkedin: "https://linkedin.com/in/usernameanda",
    figma: "https://figma.com/@usernameanda",
    skills: [
        "React & Tailwind CSS",
        "Laravel & PHP",
        "Flutter / Mobile App",
        "UI/UX Design & Figma",
        "Database & REST API",
    ],
};

export const projects = [
    {
        id: "siminba-v2",
        title: "SIMINBA — Aplikasi Inspeksi Lapangan & Pelaporan",
        category: "app", // "web" | "app" | "uiux"
        featured: true,
        year: "2026",
        summary:
            "Aplikasi mobile untuk mendukung pencatatan inspeksi lapangan, dokumentasi foto, penyimpanan lokal, dan pembuatan laporan terstruktur.",
        highlights: [
            "Mencatat data pemeriksaan dan dokumentasi secara sistematis di lapangan",
            "Menyusun rekap laporan yang rapi untuk kebutuhan operasional",
            "Dirancang agar alur input cepat dan minim kesalahan pencatatan",
        ],
        stack: ["Flutter", "Dart", "SQLite"],
        image: "/images/siminba.webp",
        demoUrl: "",
        repoUrl: "",
    },
    {
        id: "platform-konsultasi-statistik",
        title: "Portal Konsultasi Statistik & Asisten Digital",
        category: "web",
        featured: true,
        year: "2025",
        summary:
            "Platform layanan konsultasi statistik berbasis web yang mempermudah akses informasi, tanya jawab, dan panduan pengguna.",
        highlights: [
            "Menyediakan akses informasi layanan konsultasi secara terpusat",
            "Mempermudah alur komunikasi dan bantuan informasi bagi pengguna",
            "Memperhatikan keterbacaan antarmuka serta kemudahan navigasi",
        ],
        stack: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
        image: "/images/statistik-portal.webp",
        demoUrl: "",
        repoUrl: "",
    },
    {
        id: "trash-go-uiux",
        title: "TRASH GO — UI/UX Aplikasi Pengelolaan Sampah",
        category: "uiux",
        featured: true,
        year: "2025",
        summary:
            "Perancangan alur pengguna, sistem komponen antarmuka, dan prototipe aplikasi pengelolaan sampah berbasis partisipasi dan poin.",
        highlights: [
            "Menyusun alur setoran, informasi titik penampungan, dan sistem poin yang jelas",
            "Membangun komponen UI yang konsisten dengan hierarki visual yang mudah dipindai",
            "Menyediakan prototipe interaktif untuk memvalidasi pengalaman pengguna",
        ],
        stack: ["Figma", "UI Design", "UX Flow", "Prototyping"],
        image: "/images/trash-go-uiux.webp",
        demoUrl: "",
        repoUrl: "",
    },
];
