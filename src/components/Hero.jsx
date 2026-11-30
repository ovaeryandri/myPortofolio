import { ArrowRight, Globe, Smartphone, Layers } from "lucide-react";
import { profileData } from "../data/projects";

export default function Hero() {
    const highlights = [
        {
            icon: Globe,
            title: "Web Development",
            desc: "Website modern, cepat, dan responsif untuk berbagai kebutuhan.",
        },
        {
            icon: Smartphone,
            title: "App Development",
            desc: "Aplikasi fungsional yang memudahkan pencatatan dan alur kerja.",
        },
        {
            icon: Layers,
            title: "UI/UX Design",
            desc: "Desain antarmuka yang rapi, intuitif, dan enak dipandang.",
        },
    ];

    return (
        <section
            id="about"
            className="relative overflow-hidden bg-gradient-to-b from-gray-950 via-[#040c1f] to-gray-950 pt-16 pb-20 sm:pt-24 sm:pb-28"
        >
            {/* Efek Glow Biru Halus di Latar Belakang */}
            <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-purple-600/20 blur-3xl" />

            <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
                <div className="max-w-3xl">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-950/40 px-3.5 py-1.5 text-xs font-medium text-purple-300">
                        <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse" />
                        Tersedia untuk Kolaborasi & Proyek Baru
                    </div>

                    <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl sm:leading-tight">
                        Halo, saya{" "}
                        <span className="bg-gradient-to-r from-purple-400 via-fuchsia-300-300 to-indigo-400 bg-clip-text text-transparent">
                            {profileData.name}
                        </span>
                    </h1>

                    <p className="mt-3 text-lg font-medium text-purple-200/90 sm:text-xl">
                        {profileData.role}
                    </p>

                    <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
                        {profileData.tagline}
                    </p>

                    {/* Tombol Aksi & Sosial Media */}
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <a
                            href="#projects"
                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/30 transition hover:from-purple-500 hover:to-indigo-500"
                        >
                            Lihat Karya Saya
                            <ArrowRight className="h-4 w-4" />
                        </a>

                        <div className="flex items-center gap-2">
                            {profileData.github && (
                                <a
                                    href={profileData.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="GitHub"
                                    className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-slate-300 transition hover:border-purple-500/50 hover:text-purple-400"
                                >
                                    <svg
                                        className="h-5 w-5 fill-current"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                                    </svg>
                                </a>
                            )}
                            {profileData.linkedin && (
                                <a
                                    href={profileData.linkedin}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="LinkedIn"
                                    className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-slate-300 transition hover:border-purple-500/50 hover:text-purple-400"
                                >
                                    <svg
                                        className="h-5 w-5 fill-current"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                    </svg>
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Daftar Keahlian Singkat */}
                    <div className="mt-8 flex flex-wrap gap-2">
                        {profileData.skills.map((skill) => (
                            <span
                                key={skill}
                                className="rounded-lg border border-purple-900/50 bg-purple-950/25 px-3 py-1 text-xs font-medium text-slate-300"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Tiga Kartu Fokus Bidang */}
                <div className="mt-14 grid gap-5 sm:grid-cols-3">
                    {highlights.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.title}
                                className="rounded-2xl border border-purple-900/40 bg-gradient-to-b from-slate-900/90 to-gray-950/90 p-6 transition hover:border-purple-500/50"
                            >
                                <div className="mb-4 inline-flex rounded-xl bg-purple-500/10 p-3 text-purple-400 ring-1 ring-purple-500/30">
                                    <Icon className="h-6 w-6" />
                                </div>
                                <h2 className="text-base font-semibold text-white">
                                    {item.title}
                                </h2>
                                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                                    {item.desc}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
