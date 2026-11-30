import { useState } from "react";
import { Menu, X, Code2 } from "lucide-react";
import { profileData } from "../data/projects";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    const navLinks = [
        { label: "Tentang", href: "#about" },
        { label: "Proyek", href: "#projects" },
        { label: "Kontak", href: "#contact" },
    ];

    return (
        <header className="sticky top-0 z-50 border-b border-purple-950/60 bg-gray-950/80 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
                <a
                    href="#"
                    className="flex items-center gap-2 text-lg font-bold tracking-tight text-white"
                >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-indigo-700 text-white shadow-lg shadow-purple-500/20">
                        <Code2 className="h-5 w-5" />
                    </span>
                    <span>
                        {profileData.name.split(" ")[0]}
                        <span className="text-purple-400">.dev</span>
                    </span>
                </a>

                {/* Menu Desktop */}
                <nav className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-slate-300 transition hover:text-purple-400"
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        className="rounded-lg bg-gradient-to-r from-purple-600 to-purple-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-purple-600/25 transition hover:from-purple-500 hover:to-cyan-500"
                    >
                        Hubungi Saya
                    </a>
                </nav>

                {/* Tombol Menu Mobile */}
                <button
                    type="button"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle Menu"
                    className="rounded-lg border border-slate-800 p-2 text-slate-300 hover:border-purple-500/50 hover:text-white md:hidden"
                >
                    {open ? (
                        <X className="h-5 w-5" />
                    ) : (
                        <Menu className="h-5 w-5" />
                    )}
                </button>
            </div>

            {/* Dropdown Menu Mobile */}
            {open && (
                <div className="border-t border-purple-950/60 bg-gray-950 px-4 py-4 md:hidden">
                    <div className="flex flex-col gap-3">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-purple-950/40 hover:text-purple-400"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
}
