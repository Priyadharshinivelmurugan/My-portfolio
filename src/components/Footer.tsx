import React from "react";
import { Mail, Phone, Github, Linkedin, ArrowUp } from "lucide-react";
import { motion } from "motion/react";

export default function Footer() {
  const currentYear = 2026;

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200/50 dark:border-slate-800/80 transition-colors duration-300 py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Brand/About (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" className="flex items-center space-x-2 w-fit">
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-600 via-violet-600 to-sky-400 bg-clip-text text-transparent">
                Priyadharshini.V
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-violet-600 animate-pulse"></span>
            </a>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-light max-w-sm">
              Passionate MCA student pursuing Software Development, Deep Learning algorithms, and robust cloud deployments. Continually learning and coding emerging technologies to build state-of-the-art solutions.
            </p>
          </div>

          {/* Quick Links (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              <a href="#home" className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors w-fit">Home</a>
              <a href="#about" className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors w-fit">About Me</a>
              <a href="#skills" className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors w-fit">My Skills</a>
              <a href="#projects" className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors w-fit">Projects</a>
              <a href="#certifications" className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors w-fit">Credentials</a>
              <a href="#contact" className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors w-fit">Contact</a>
            </div>
          </div>

          {/* Connect (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Connect with me</h4>
            <div className="flex space-x-3">
              <a
                href="mailto:priyavelmurugan200423@gmail.com"
                className="p-2.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 hover:-translate-y-1 transition-all shadow-sm"
                aria-label="Email Address"
              >
                <Mail size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/priya-dharshini-921a3927b"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 hover:-translate-y-1 transition-all shadow-sm"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="https://github.com/Priyadharshinivelmurugan"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 hover:-translate-y-1 transition-all shadow-sm"
                aria-label="GitHub Profile"
              >
                <Github size={16} />
              </a>
              <a
                href="tel:8838182285"
                className="p-2.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 hover:-translate-y-1 transition-all shadow-sm"
                aria-label="Phone Number"
              >
                <Phone size={16} />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-10 mt-10 border-t border-slate-200/50 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 dark:text-slate-500">
            © {currentYear} Priyadharshini V. All Rights Reserved.
          </p>
          
          <button
            onClick={scrollToTop}
            className="group flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-slate-200/50 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-sky-400 hover:bg-white dark:hover:bg-slate-900 shadow-sm transition-colors cursor-pointer"
          >
            <span>Scroll to Top</span>
            <ArrowUp size={12} className="group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
