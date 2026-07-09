import { useState, useEffect } from "react";
import LoadingScreen from "./components/LoadingScreen";
import AnimatedCursor from "./components/AnimatedCursor";
import ParticlesBg from "./components/ParticlesBg";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ResumeModal from "./components/ResumeModal";

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("portfolio_dark_mode");
      if (saved !== null) {
        return saved === "true";
      }
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("portfolio_dark_mode", String(darkMode));
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-blue-100 dark:from-[#0B0D13] dark:via-[#131620] dark:to-[#090A0E] text-slate-800 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden">
      {/* Absolute background patterns */}
      <ParticlesBg />

      {/* Decorative ambient blurred circles from Sleek Interface theme */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-200/30 dark:bg-blue-500/5 rounded-full blur-3xl pointer-events-none z-0"></div>
      <div className="absolute top-1/2 -right-24 w-96 h-96 bg-purple-200/20 dark:bg-purple-500/5 rounded-full blur-3xl pointer-events-none z-0"></div>
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-sky-200/20 dark:bg-sky-500/5 rounded-full blur-3xl pointer-events-none z-0"></div>
      
      {/* Loading Splash screen */}
      <LoadingScreen />

      {/* Trailing Spring Cursor (Disabled on mobile) */}
      <AnimatedCursor />

      {/* Floating Scroll to Top Action FAB */}
      <ScrollToTop />

      {/* Core Layout Header */}
      <Header darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />

      {/* Grid wrapper */}
      <main className="relative z-10">
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      {/* Layout Footer */}
      <Footer />

      {/* Interactive CV Resume Modal Sheet */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}

