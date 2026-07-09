import { useState, useEffect } from "react";
import { Download, MessageSquare, Terminal, Award, FileText, ArrowDown, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
// @ts-ignore
import developerAvatar from "../assets/images/developer_avatar_1783588445151.jpg";

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const words = [
    "MCA Student",
    "Aspiring Software Developer",
    "Python Developer",
    "Web Developer"
  ];

  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const handleType = () => {
      const fullWord = words[currentWordIndex];
      if (!isDeleting) {
        // Typing
        setCurrentText(fullWord.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullWord) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullWord.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 bg-transparent overflow-hidden"
    >
      {/* Decorative Blob backgrounds */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-blue-600/10 to-violet-600/10 rounded-full filter blur-[100px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text content (7 columns on desktop) */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full glass-panel border border-blue-500/10 text-blue-600 dark:text-sky-400 bg-white/50 dark:bg-slate-900/30 text-xs font-semibold tracking-wider mx-auto lg:mx-0 shadow-sm w-fit">
                <Terminal size={14} className="animate-pulse" />
                <span>WELCOME TO MY DIGITAL SPACE</span>
              </div>

              {/* Title */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                Hi, I am <br />
                <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-sky-400 bg-clip-text text-transparent">
                  Priyadharshini V
                </span>
              </h1>

              {/* Typing Animation */}
              <div className="h-10 text-xl sm:text-2xl font-medium text-slate-700 dark:text-slate-200">
                <span className="typing-cursor pb-1 border-blue-600 dark:border-sky-400 text-blue-600 dark:text-sky-400 font-semibold font-mono">
                  {currentText || "\u00A0"}
                </span>
              </div>

              {/* Intro paragraph */}
              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                Passionate MCA student with a strong foundation in software development, web technologies, and machine learning. I enjoy building innovative applications, solving real-world problems, and continuously learning emerging technologies.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={onOpenResume}
                className="w-full sm:w-auto px-8 py-4 rounded-full font-semibold bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-xl hover:shadow-blue-500/25 dark:hover:shadow-violet-500/25 hover:-translate-y-0.5 transition-all flex items-center justify-center space-x-2 group cursor-pointer"
              >
                <FileText size={18} className="group-hover:scale-110 transition-transform" />
                <span>View Resume</span>
              </button>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-full font-semibold border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:-translate-y-0.5 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <MessageSquare size={18} />
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Statistics Section (MCA Student special highlights) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-6 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 w-full"
            >
              <div>
                <h4 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">70%</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wide font-semibold">BCA Score</p>
              </div>
              <div className="border-l border-slate-200 dark:border-slate-800 pl-4">
                <h4 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">3+</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wide font-semibold">Core Tech Projects</p>
              </div>
              <div className="border-l border-slate-200 dark:border-slate-800 pl-4">
                <h4 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-indigo-600 to-sky-500 bg-clip-text text-transparent">NPTEL</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wide font-semibold">Certified</p>
              </div>
            </motion.div>
          </div>

          {/* Right illustration / Avatar (5 columns on desktop) */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="relative w-72 h-72 sm:w-85 sm:h-85 lg:w-96 lg:h-96"
            >
              {/* Spinning glowing border orb */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600 via-violet-600 to-sky-400 animate-spin opacity-30 blur-md duration-10000" />

              {/* Inner floating border */}
              <div className="absolute inset-4 rounded-3xl border border-white/25 dark:border-slate-800/50 glass-panel shadow-2xl overflow-hidden group">
                <img
                  src={developerAvatar}
                  alt="Priyadharshini V - MCA Student"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Small floating accessory badge */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-4 -right-2 glass-panel p-3 rounded-2xl border border-white/30 dark:border-slate-800 shadow-xl flex items-center space-x-2 bg-white/80 dark:bg-slate-900/80"
              >
                <div className="p-2 bg-blue-500/10 text-blue-600 dark:text-sky-400 rounded-lg">
                  <Award size={18} />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-800 dark:text-white">NPTEL Cloud</h5>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Certified Student</p>
                </div>
              </motion.div>

              <motion.div
                animate={{
                  y: [0, 10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2,
                }}
                className="absolute -bottom-4 -left-4 glass-panel p-3 rounded-2xl border border-white/30 dark:border-slate-800 shadow-xl flex items-center space-x-2 bg-white/80 dark:bg-slate-900/80"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Available for Opportunities</span>
              </motion.div>
            </motion.div>
          </div>

        </div>
        
        {/* Scroll indicator */}
        <div className="hidden sm:flex justify-center mt-12">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex flex-col items-center text-slate-400 hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
          >
            <span className="text-xs uppercase tracking-widest mb-2 font-semibold">Scroll Down</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <ArrowDown size={16} />
            </motion.div>
          </a>
        </div>
      </div>
    </section>
  );
}
