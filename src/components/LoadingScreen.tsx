import { useState, useEffect } from "react";
import { Terminal, Shield } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsVisible(false), 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center z-50 overflow-hidden select-none"
        >
          {/* Futuristic ambient backing glow */}
          <div className="absolute w-[300px] h-[300px] bg-blue-600/10 rounded-full filter blur-[80px] animate-pulse pointer-events-none" />

          <div className="max-w-md w-full px-6 flex flex-col items-center text-center space-y-6 z-10">
            {/* Holographic Logo Badge */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="p-4 bg-gradient-to-tr from-blue-600 to-violet-600 rounded-3xl shadow-xl shadow-blue-500/10 border border-white/10"
            >
              <Terminal className="text-white animate-pulse" size={32} />
            </motion.div>

            {/* Title */}
            <div className="space-y-1">
              <h2 className="text-xl font-bold tracking-tight text-white">
                Priyadharshini V
              </h2>
              <p className="text-[10px] uppercase font-mono tracking-widest text-blue-500 font-semibold">
                Initializing Portfolio Assets
              </p>
            </div>

            {/* Futuristic Terminal Status Line */}
            <div className="font-mono text-[10px] text-slate-500 bg-slate-900/60 border border-slate-800 rounded-lg p-2.5 w-64 text-left shadow-inner">
              <div className="flex items-center space-x-1">
                <span className="text-emerald-500">✔</span>
                <span>CNN model initialized.</span>
              </div>
              <div className="flex items-center space-x-1 mt-1">
                <span className="text-emerald-500">✔</span>
                <span>Poppins typography loaded.</span>
              </div>
              <div className="flex items-center space-x-1 mt-1">
                <span className="text-blue-500 font-bold">&gt;</span>
                <span>Injecting custom animations...</span>
              </div>
            </div>

            {/* Progress bar container */}
            <div className="space-y-2 w-64">
              <div className="h-1.5 w-full bg-slate-900 border border-slate-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-500 via-violet-500 to-sky-400 rounded-full"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                <span>SYSTEM DIAGNOSTICS</span>
                <span className="font-bold">{Math.min(progress, 100)}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
