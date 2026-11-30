import { useState } from "react";
import {
    ExternalLink,
    FolderGit2,
    X,
    Layers,
    CheckCircle2,
} from "lucide-react";
import { projects } from "../data/projects";

const CATEGORIES = [
    { id: "all", label: "Semua Proyek" },
    { id: "web", label: "Web" },
    { id: "app", label: "Aplikasi" },
    { id: "uiux", label: "UI/UX Design" },
];

const CATEGORY_BADGE = {
    web: {
        label: "Web",
        style: "border-purple-500/30 bg-purple-500/10 text-purple-300",
    },
    app: {
        label: "Aplikasi",
        style: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
    },
    uiux: {
        label: "UI/UX Design",
        style: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300",
    },
};

export default function ProjectsSection() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [selectedProject, setSelectedProject] = useState(null);

    const filteredProjects =
        activeCategory === "all"
            ? projects
            : projects.filter((item) => item.category === activeCategory);

    return (
        <section
            id="projects"
            className="relative border-t border-purple-950/50 bg-gray-950 py-20 sm:py-24"
        >
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
                {/* Header Bagian */}
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <span className="text-xs font-semibold tracking-wider text-purple-400 uppercase">
                            Portofolio Karya
                        </span>
                        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Proyek Pilihan
                        </h2>
                        <p className="mt-2 max-w-xl text-sm text-slate-400 sm:text-base">
                            Kumpulan hasil pengembangan web, aplikasi, serta
                            perancangan antarmuka dan pengalaman pengguna.
                        </p>
                    </div>

                    {/* Tombol Filter Kategori */}
                    <div className="flex flex-wrap gap-2">
                        {CATEGORIES.map((cat) => {
                            const isActive = activeCategory === cat.id;
                            return (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => setActiveCategory(cat.id)}
                                    className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                                        isActive
                                            ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-600/25"
                                            : "border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-purple-500/40 hover:text-white"
                                    }`}
                                >
                                    {cat.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Grid Kartu Proyek */}
                {filteredProjects.length === 0 ? (
                    <div className="mt-12 rounded-2xl border border-slate-800/80 bg-slate-900/40 p-12 text-center">
                        <Layers className="mx-auto h-10 w-10 text-purple-400/70" />
                        <p className="mt-3 text-base font-medium text-slate-300">
                            Belum ada proyek pada kategori ini.
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                            Tambahkan proyek baru di file{" "}
                            <code className="text-purple-400">
                                src/data/projects.js
                            </code>
                            .
                        </p>
                    </div>
                ) : (
                    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {filteredProjects.map((project) => {
                            const badge = CATEGORY_BADGE[project.category] || {
                                label: project.category,
                                style: "border-purple-500/30 bg-purple-500/10 text-purple-300",
                            };

                            return (
                                <article
                                    key={project.id}
                                    onClick={() => setSelectedProject(project)}
                                    className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-purple-900/40 bg-gradient-to-b from-slate-900/90 to-[#050b18] transition duration-300 hover:-translate-y-1 hover:border-purple-500/60 hover:shadow-xl hover:shadow-purple-950/60"
                                >
                                    {/* Thumbnail Gambar */}
                                    <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#050b18] via-transparent to-transparent opacity-70" />
                                    </div>

                                    {/* Konten Kartu */}
                                    <div className="flex flex-1 flex-col p-5">
                                        <div className="flex items-center justify-between gap-2">
                                            <span
                                                className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${badge.style}`}
                                            >
                                                {badge.label}
                                            </span>
                                            <span className="text-xs text-slate-500">
                                                {project.year}
                                            </span>
                                        </div>

                                        <h3 className="mt-3 text-lg font-semibold text-white transition group-hover:text-purple-300">
                                            {project.title}
                                        </h3>

                                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
                                            {project.summary}
                                        </p>

                                        {/* Tag Stack / Tools */}
                                        <div className="mt-4 flex flex-wrap gap-1.5">
                                            {project.stack
                                                .slice(0, 3)
                                                .map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="rounded-md border border-slate-800 bg-slate-950/80 px-2.5 py-1 text-xs text-slate-300"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                        </div>

                                        {/* Footer Kartu */}
                                        <div className="mt-auto flex items-center justify-between border-t border-slate-800/80 pt-4 mt-5 text-xs font-medium text-purple-400">
                                            <span>
                                                Lihat Detail Studi Kasus
                                            </span>
                                            <span>→</span>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Modal Detail Proyek */}
            {selectedProject && (
                <div
                    onClick={() => setSelectedProject(null)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-purple-800/50 bg-gradient-to-b from-slate-900 to-gray-950 p-6 text-slate-100 shadow-2xl"
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <span className="inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-0.5 text-xs font-medium text-purple-300">
                                    {CATEGORY_BADGE[selectedProject.category]
                                        ?.label ||
                                        selectedProject.category}{" "}
                                    • {selectedProject.year}
                                </span>
                                <h3 className="mt-2 text-2xl font-bold text-white">
                                    {selectedProject.title}
                                </h3>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedProject(null)}
                                aria-label="Tutup Detail"
                                className="rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-400 transition hover:border-purple-500/40 hover:text-white"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="mt-5 overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
                            <img
                                src={selectedProject.image}
                                alt={selectedProject.title}
                                className="max-h-72 w-full object-cover"
                            />
                        </div>

                        <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                            {selectedProject.summary}
                        </p>

                        {selectedProject.highlights?.length > 0 && (
                            <div className="mt-5">
                                <h4 className="text-sm font-semibold text-purple-300">
                                    Poin Utama / Fitur
                                </h4>
                                <ul className="mt-2.5 space-y-2">
                                    {selectedProject.highlights.map(
                                        (point, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start gap-2.5 text-sm text-slate-300"
                                            >
                                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                                                <span>{point}</span>
                                            </li>
                                        ),
                                    )}
                                </ul>
                            </div>
                        )}

                        <div className="mt-5">
                            <h4 className="text-sm font-semibold text-purple-300">
                                Teknologi / Tools
                            </h4>
                            <div className="mt-2 flex flex-wrap gap-2">
                                {selectedProject.stack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-lg border border-purple-900/50 bg-purple-950/30 px-3 py-1 text-xs font-medium text-purple-200"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Tombol Tautan Eksternal */}
                        <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-800 pt-5">
                            {selectedProject.demoUrl && (
                                <a
                                    href={selectedProject.demoUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:from-purple-500 hover:to-indigo-500"
                                >
                                    <ExternalLink className="h-4 w-4" />
                                    Buka Demo / Prototype
                                </a>
                            )}

                            {selectedProject.repoUrl && (
                                <a
                                    href={selectedProject.repoUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-purple-500/50 hover:text-white"
                                >
                                    <Github className="h-4 w-4" />
                                    Lihat Kode / Detail
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
