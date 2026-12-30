import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Tools } from "./components/Tools";
import { Projects } from "./components/Projects";
import { ExperienceEducation } from "./components/ExperienceEducation";
import { Faq } from "./components/Faq";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { BackToTop } from "./components/BackToTop";
import { ScrollProgress } from "./components/ScrollProgress";

export default function App() {
  return (
    <>
      {/* Accessibility: skip repeated navigation */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-pine-800 focus:px-6 focus:py-3 focus:text-sm focus:font-bold focus:text-cream-50 focus:shadow-lift"
      >
        Skip to main content
      </a>

      <ScrollProgress />
      <Navbar />

      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Tools />
        <Projects />
        <ExperienceEducation />
        <Faq />
        <Contact />
      </main>

      <Footer />
      <BackToTop />

      {/* Subtle paper-grain texture over the whole page */}
      <div className="grain-overlay" aria-hidden="true" />
    </>
  );
}
