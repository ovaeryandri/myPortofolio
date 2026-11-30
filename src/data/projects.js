export const profileData = {
    name: "Nama Anda",
    role: "Web Developer, App Developer & UI/UX Designer",
    tagline:
        "Membangun aplikasi web, aplikasi mobile, dan antarmuka modern yang fungsional, cepat, dan nyaman digunakan.",
    location: "Indonesia",
    email: "emailanda@contoh.com",
    github: "https://github.com/usernameanda",
    linkedin: "https://linkedin.com/in/usernameanda",
    figma: "https://figma.com/@usernameanda",
    skills: [
        "React & Tailwind CSS",
        "JavaScript / TypeScript",
        "Mobile App Development",
        "UI/UX Design & Prototyping",
        "REST API & Git",
    ],
};

export const projects = [
    {
        id: "proj-1",
        title: "Sistem Informasi & Dashboard Operasional",
        category: "web", // "web" | "app" | "uiux"
        featured: true,
        year: "2026",
        summary:
            "Aplikasi web responsif dengan panel monitoring, filter data dinamis, dan tata letak gelap yang nyaman dilihat.",
        highlights: [
            "Antarmuka responsif di desktop maupun layar kecil",
            "Komponen tabel dan kartu statistik modular",
        ],
        stack: ["React", "Tailwind CSS", "Vite"],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
        demoUrl: "https://example.com",
        repoUrl: "https://github.com/usernameanda/project-web",
    },
    {
        id: "proj-2",
        title: "Aplikasi Pencatat Aktivitas & Laporan Lapangan",
        category: "app",
        featured: true,
        year: "2026",
        summary:
            "Aplikasi mobile untuk mencatat progres tugas, dokumentasi foto, dan rekap status secara terstruktur.",
        highlights: [
            "Alur input cepat dengan validasi form yang jelas",
            "Ringkasan progres harian yang mudah dipantau",
        ],
        stack: ["Mobile App", "SQLite / Local", "REST API"],
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=80",
        demoUrl: "https://example.com/demo-app",
        repoUrl: "https://github.com/usernameanda/project-app",
    },
    {
        id: "proj-3",
        title: "Desain Sistem & Prototipe Aplikasi Keuangan",
        category: "uiux",
        featured: true,
        year: "2025",
        summary:
            "Perancangan *wireframe*, *design system* komponen, dan prototipe interaktif untuk pengalaman transaksi yang ringkas.",
        highlights: [
            "Konsistensi tipografi, *spacing*, dan kontras warna",
            "Prototipe alur pengguna yang dapat diuji langsung",
        ],
        stack: ["Figma", "Design System", "Prototyping"],
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1000&q=80",
        demoUrl: "https://www.figma.com",
        repoUrl: "",
    },
];
