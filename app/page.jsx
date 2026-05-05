import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import ProjectSection from "@/components/ProjectSection";
import TechProcessSection from "@/components/TechProcessSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="home">
        <HeroSection />

        <div className="feature-wave-wrap" aria-hidden="true">
          <img src="/assets/wave-btm.png" alt="" />
        </div>

        <ProjectSection />
        <AboutSection />
        <TechProcessSection />

        <div className="process-wave-wrap" aria-hidden="true">
          <img src="/assets/wave-top.png" alt="" />
        </div>

        <ContactSection />
      </main>

      <footer className="site-footer">
        <p>&copy; 2026 Rulif Fadria Nirwansyah. Personal project portfolio.</p>
      </footer>
    </>
  );
}
