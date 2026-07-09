import { useState } from "react";
import { Github, ExternalLink, Cpu, CheckCircle2, ShieldCheck, Play, HelpCircle, Sparkles, X, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
// @ts-ignore
import projectImg from "../assets/images/fake_logo_detection_1783588459837.jpg";

const projectData = {
  title: "Fake Logo Detection System",
  description: "Developed an advanced machine learning-based logo verification system using Convolutional Neural Networks (CNN) and Structural Similarity Index Measure (SSIM) techniques to identify fake and counterfeit logos accurately across digital products.",
  image: projectImg,
  techStack: ["Python", "TensorFlow", "OpenCV", "Django", "Machine Learning", "Deep Learning"],
  features: [
    "Image Classification via CNN",
    "Logo Verification via SSIM Indices",
    "Deep Learning Feature Extraction",
    "Robust Django REST Admin Server",
    "Computer Vision Preprocessing"
  ],
  githubUrl: "https://github.com/Priyadharshinivelmurugan",
};

// Simulated mock logos for the simulator
const logoSamples = [
  { id: "nike-real", brand: "Nike", type: "Genuine", ssim: 0.98, cnn: 0.99, image: "https://picsum.photos/seed/nike-real/300/300" },
  { id: "nike-fake", brand: "Nike", type: "Counterfeit", ssim: 0.42, cnn: 0.12, image: "https://picsum.photos/seed/nike-fake/300/300" },
  { id: "adidas-real", brand: "Adidas", type: "Genuine", ssim: 0.97, cnn: 0.98, image: "https://picsum.photos/seed/adidas-real/300/300" },
  { id: "adidas-fake", brand: "Adidas", type: "Counterfeit", ssim: 0.38, cnn: 0.08, image: "https://picsum.photos/seed/adidas-fake/300/300" },
];

export default function Projects() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [selectedSample, setSelectedSample] = useState(logoSamples[0]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<typeof logoSamples[0] | null>(null);

  const startScan = () => {
    setIsScanning(true);
    setScanResult(null);
    setTimeout(() => {
      setIsScanning(false);
      setScanResult(selectedSample);
    }, 2500); // 2.5s scanning effect
  };

  return (
    <section
      id="projects"
      className="py-24 bg-transparent transition-colors duration-300 relative overflow-hidden"
    >
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gradient-to-br from-blue-600/5 to-purple-600/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400 mb-2 font-mono">
            PORTFOLIO HIGHLIGHTS
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Featured Projects
          </p>
          <div className="h-1.5 w-16 bg-gradient-to-r from-blue-600 to-violet-600 rounded-full mx-auto mt-4" />
        </div>

        {/* Project Card Grid (Single featured premium card as requested) */}
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group glass-panel rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-blue-500/5 dark:hover:shadow-violet-500/5 border border-slate-200/50 dark:border-slate-800/80 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-0"
          >
            {/* Project Image Panel (5 columns) */}
            <div className="lg:col-span-5 relative overflow-hidden h-64 lg:h-auto min-h-[300px]">
              <img
                src={projectData.image}
                alt={projectData.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex flex-col justify-end p-6">
                <span className="text-[10px] font-bold tracking-widest uppercase bg-blue-600 text-white px-3 py-1 rounded-full w-fit mb-2">
                  Computer Vision
                </span>
                <h4 className="text-xl font-bold text-white">CNN + SSIM Verification</h4>
              </div>
            </div>

            {/* Project Content Panel (7 columns) */}
            <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                  {projectData.title}
                </h3>
                
                <p className="text-sm text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                  {projectData.description}
                </p>

                {/* Features Checklist */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  {projectData.features.map((feature, i) => (
                    <div key={i} className="flex items-center space-x-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                      <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Technologies used */}
                <div className="flex flex-wrap gap-2 pt-4">
                  {projectData.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-semibold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 px-3 py-1 rounded-full border border-slate-200/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800/60">
                <button
                  onClick={() => setIsDemoOpen(true)}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:shadow-lg hover:shadow-blue-500/20 text-white font-semibold text-xs flex items-center justify-center space-x-2 group cursor-pointer"
                >
                  <Play size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  <span>Interactive Live Demo</span>
                </button>
                <a
                  href={projectData.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300 font-semibold text-xs flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                >
                  <Github size={14} />
                  <span>GitHub Repository</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Interactive Live Demo Modal */}
      <AnimatePresence>
        {isDemoOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDemoOpen(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-200/50 dark:border-slate-800 z-10 flex flex-col"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-slate-100 dark:border-slate-800/80 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-500/10 text-blue-600 rounded-lg">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-lg">Logo Authenticator Lab</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Convolutional Neural Networks & SSIM Comparison</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsDemoOpen(false)}
                  className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                
                {/* Simulator Selection Left */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                      1. Select Logo Sample
                    </label>
                    <p className="text-xs text-slate-400">Choose a genuine or modified logo to evaluate through the AI scanner.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {logoSamples.map((sample) => (
                      <button
                        key={sample.id}
                        onClick={() => {
                          setSelectedSample(sample);
                          setScanResult(null);
                        }}
                        className={`p-3.5 rounded-2xl border text-left transition-all relative overflow-hidden group cursor-pointer ${
                          selectedSample.id === sample.id
                            ? "border-blue-600 bg-blue-500/5 dark:bg-blue-600/5"
                            : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-transparent"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-800 dark:text-white">{sample.brand}</span>
                          <span
                            className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                              sample.type === "Genuine"
                                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                : "bg-red-500/10 text-red-600"
                            }`}
                          >
                            {sample.type}
                          </span>
                        </div>
                        <div className="mt-3 w-12 h-12 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-hidden border border-slate-200/10">
                          <img
                            src={sample.image}
                            alt={sample.brand}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={startScan}
                    disabled={isScanning}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:shadow-lg text-white font-bold text-sm transition-all flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
                  >
                    {isScanning ? (
                      <>
                        <RefreshCw size={16} className="animate-spin" />
                        <span>Analyzing Logo Vectors...</span>
                      </>
                    ) : (
                      <>
                        <Cpu size={16} />
                        <span>Run ML Diagnostics</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Scanning Screen Right */}
                <div className="flex flex-col items-center justify-center">
                  <div className="relative w-64 h-64 rounded-2xl bg-slate-950 border border-slate-800 shadow-inner flex items-center justify-center overflow-hidden">
                    {/* Simulated scanning animation */}
                    <img
                      src={selectedSample.image}
                      alt="Sample"
                      className={`w-full h-full object-cover transition-all ${
                        isScanning ? "opacity-60 saturate-150 blur-[1px]" : "opacity-90"
                      }`}
                      referrerPolicy="no-referrer"
                    />

                    {/* Laser overlay line */}
                    {isScanning && (
                      <motion.div
                        initial={{ top: 0 }}
                        animate={{ top: "100%" }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                        className="absolute left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent shadow-[0_0_12px_#22d3ee] z-20"
                      />
                    )}

                    {/* Holographic scanner grid */}
                    <div className="absolute inset-0 bg-slate-950/20 pointer-events-none grid-bg opacity-30" />

                    {isScanning && (
                      <div className="absolute inset-0 flex items-center justify-center bg-slate-950/40 backdrop-blur-[1px] text-cyan-400 text-xs font-mono font-semibold animate-pulse">
                        Scanning SSIM Bounds...
                      </div>
                    )}
                  </div>

                  {/* Diagnostic Results Card */}
                  <div className="w-full mt-6">
                    {scanResult ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`p-5 rounded-2xl border text-center space-y-3 ${
                          scanResult.type === "Genuine"
                            ? "bg-emerald-500/5 border-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                            : "bg-red-500/5 border-red-500/15 text-red-800 dark:text-red-300"
                        }`}
                      >
                        <h4 className="font-bold text-sm uppercase tracking-wider">
                          Result: {scanResult.type === "Genuine" ? "✔ Verified Genuine Logo" : "⚠ Counterfeit Logo Flagged"}
                        </h4>
                        
                        <div className="grid grid-cols-2 gap-4 text-xs font-mono text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-200/20">
                          <div>
                            <span className="block text-[10px] uppercase text-slate-400">SSIM Index</span>
                            <span className="text-sm font-bold text-slate-800 dark:text-white">
                              {scanResult.ssim}
                            </span>
                          </div>
                          <div>
                            <span className="block text-[10px] uppercase text-slate-400">CNN Confidence</span>
                            <span className="text-sm font-bold text-slate-800 dark:text-white">
                              {(scanResult.cnn * 100).toFixed(0)}%
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="p-5 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-center text-slate-400 dark:text-slate-500 text-xs flex flex-col items-center justify-center py-8">
                        <HelpCircle size={24} className="mb-2 opacity-50" />
                        <span>Awaiting model execution parameters</span>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
