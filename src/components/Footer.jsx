import { profileData } from "../data/projects";

export default function Footer() {
    return (
        <footer className="border-t border-blue-950/60 bg-gray-950 py-8">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
                <p>
                    © {new Date().getFullYear()}{" "}
                    <span className="text-slate-300">{profileData.name}</span>.
                    Seluruh hak cipta dilindungi.
                </p>
                <p>Dibangun dengan React & Tailwind CSS</p>
            </div>
        </footer>
    );
}
