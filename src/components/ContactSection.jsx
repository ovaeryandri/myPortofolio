import { useState } from "react";
import { Mail, Copy, Check, ArrowUpRight, MapPin } from "lucide-react";
import { profileData } from "../data/projects";

export default function ContactSection() {
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profileData.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            // Fallback jika clipboard diblokir browser
        }
    };

    const socialLinks = [
        { label: "GitHub", url: profileData.github },
        { label: "LinkedIn", url: profileData.linkedin },
        { label: "Figma", url: profileData.figma },
    ].filter((item) => Boolean(item.url));

    return (
        <section
            id="contact"
            className="relative overflow-hidden border-t border-purple-950/60 bg-gradient-to-b from-gray-950 via-[#040e24] to-gray-950 py-20 sm:py-24"
        >
            {/* Efek Glow Biru Halus */}
            <div className="pointer-events-none absolute bottom-0 left-1/2 h-80 w-[38rem] -translate-x-1/2 rounded-full bg-purple-600/15 blur-3xl" />

            <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
                <span className="text-xs font-semibold tracking-wider text-purple-400 uppercase">
                    Kontak & Kolaborasi
                </span>

                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    Mari Bangun Sesuatu Bersama
                </h2>

                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
                    Tertarik berdiskusi mengenai pengembangan website, pembuatan
                    aplikasi, atau perancangan UI/UX? Silakan hubungi saya
                    melalui email atau tautan di bawah ini.
                </p>

                {/* Kartu Kontak Utama */}
                <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-purple-800/40 bg-slate-900/70 p-6 backdrop-blur-sm sm:p-8">
                    <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                        <div className="flex items-center gap-3 text-left">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400 ring-1 ring-purple-500/30">
                                <Mail className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-xs text-slate-400">
                                    Alamat Email
                                </p>
                                <p className="text-sm font-semibold text-white sm:text-base">
                                    {profileData.email}
                                </p>
                            </div>
                        </div>

                        <div className="flex w-full gap-2.5 sm:w-auto">
                            <button
                                type="button"
                                onClick={handleCopyEmail}
                                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-purple-500/50 hover:text-white sm:flex-initial"
                            >
                                {copied ? (
                                    <>
                                        <Check className="h-4 w-4 text-emerald-400" />
                                        <span>Tersalin</span>
                                    </>
                                ) : (
                                    <>
                                        <Copy className="h-4 w-4" />
                                        <span>Salin</span>
                                    </>
                                )}
                            </button>

                            <a
                                href={`mailto:${profileData.email}`}
                                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-purple-600/25 transition hover:from-purple-500 hover:to-indigo-500 sm:flex-initial"
                            >
                                <span>Kirim Email</span>
                                <ArrowUpRight className="h-4 w-4" />
                            </a>
                        </div>
                    </div>

                    {/* Tautan Sosial & Lokasi */}
                    <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 sm:flex-row">
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                            <MapPin className="h-4 w-4 text-purple-400" />
                            <span>{profileData.location}</span>
                        </div>

                        <div className="flex flex-wrap justify-center gap-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-purple-500/50 hover:text-purple-300"
                                >
                                    <span>{social.label}</span>
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
