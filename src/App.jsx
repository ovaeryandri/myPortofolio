import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
    return (
        <div className="min-h-screen bg-gray-950 text-slate-100 selection:bg-blue-600 selection:text-white">
            <Navbar />
            <main>
                <Hero />
                <ProjectsSection />
                <ContactSection />
            </main>
            <Footer />
        </div>
    );
}
