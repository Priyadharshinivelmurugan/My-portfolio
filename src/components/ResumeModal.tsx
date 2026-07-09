import { Mail, Phone, Github, Linkedin, Printer, X, Award, Briefcase, GraduationCap, Code, MapPin } from "lucide-react";
import { motion } from "motion/react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-200/50 dark:border-slate-800 z-10 flex flex-col max-h-[90vh] print:max-h-full print:border-none print:shadow-none print:rounded-none"
      >
        
        {/* Header (No-Print Controls) */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800/80 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50 print:hidden">
          <div className="flex items-center space-x-2 text-blue-600 dark:text-sky-400">
            <Printer size={18} />
            <span className="text-xs font-bold uppercase tracking-wider">Interactive Resume Sheet</span>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:shadow-lg text-white font-bold text-xs rounded-xl flex items-center space-x-2 cursor-pointer"
            >
              <Printer size={14} />
              <span>Print / Save as PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Scrollable CV Document */}
        <div id="printable-resume-document" className="p-8 sm:p-12 overflow-y-auto space-y-8 text-slate-800 dark:text-slate-100 print:overflow-visible print:p-0">
          
          {/* Resume Header Section */}
          <div className="border-b border-slate-200 dark:border-slate-800 pb-6 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
                Priyadharshini V
              </h1>
              <p className="text-sm font-semibold tracking-widest uppercase text-blue-600 dark:text-sky-400 font-mono">
                MCA Student | Aspiring Software Developer
              </p>
            </div>
            
            {/* Quick Contacts */}
            <div className="text-xs space-y-1.5 text-slate-500 dark:text-slate-400 sm:text-right font-mono">
              <div className="flex items-center sm:justify-end space-x-2">
                <Mail size={12} className="text-blue-600 dark:text-sky-400" />
                <span>priyavelmurugan200423@gmail.com</span>
              </div>
              <div className="flex items-center sm:justify-end space-x-2">
                <Phone size={12} className="text-violet-600 dark:text-violet-400" />
                <span>+91 88381 82285</span>
              </div>
              <div className="flex items-center sm:justify-end space-x-2">
                <MapPin size={12} className="text-emerald-500" />
                <span>Coimbatore, Tamil Nadu</span>
              </div>
            </div>
          </div>

          {/* Core Body Columns */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 print:grid-cols-12 print:gap-8">
            
            {/* Left Column (8 cols): Summary, Projects, Education */}
            <div className="md:col-span-8 space-y-8 print:col-span-8">
              
              {/* Objective */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-950 dark:text-white flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                  <Briefcase size={14} className="text-blue-600 dark:text-sky-400" />
                  <span>Professional Objective</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                  Passionate Master of Computer Applications (MCA) student seeking to contribute strong software development practices, machine learning algorithms, and deep analytical logic to a growth-oriented tech firm. Highly eager to solve real-world industry problems while continually upgrading skills in modern frameworks.
                </p>
              </div>

              {/* Projects */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-950 dark:text-white flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                  <Code size={14} className="text-violet-600" />
                  <span>Academic Projects</span>
                </h3>
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-start">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        Fake Logo Detection System
                      </h4>
                      <span className="text-[10px] font-mono text-slate-400">ML Engine</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Technologies: Python, TensorFlow, OpenCV, Django, Convolutional Neural Networks (CNN), SSIM
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                      Developed a computer vision verification module to identify counterfeit brand logos. Implemented SSIM pixel comparisons paired with deep learning CNN classification pipelines to flag anomalous logo patterns with a high degree of confidence.
                    </p>
                  </div>
                </div>
              </div>

              {/* Education */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-950 dark:text-white flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                  <GraduationCap size={14} className="text-emerald-500" />
                  <span>Academic Qualifications</span>
                </h3>
                <div className="space-y-4">
                  {/* MCA */}
                  <div className="text-xs sm:text-sm flex justify-between items-start">
                    <div className="space-y-1">
                      <h4 className="font-bold text-slate-900 dark:text-white">Master of Computer Applications (MCA)</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400">KGiSL Institute of Information Management</p>
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-500">2025 – 2027</span>
                  </div>
                  {/* BCA */}
                  <div className="text-xs sm:text-sm flex justify-between items-start">
                    <div className="space-y-1">
                      <h4 className="font-bold text-slate-900 dark:text-white">Bachelor of Computer Applications (BCA)</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400">KG College of Arts and Science | Score: 70%</p>
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-500">2022 – 2025</span>
                  </div>
                  {/* HSC */}
                  <div className="text-xs sm:text-sm flex justify-between items-start">
                    <div className="space-y-1">
                      <h4 className="font-bold text-slate-900 dark:text-white">Higher Secondary Certificate (HSC)</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400">SVGV Matric Higher Secondary School | Score: 71.5%</p>
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-500">2021 – 2022</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column (4 cols): Skills, Certifications */}
            <div className="md:col-span-4 space-y-8 print:col-span-4">
              
              {/* Technical Skills */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-950 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2 flex items-center space-x-2">
                  <Code size={14} className="text-blue-600" />
                  <span>Technical Skills</span>
                </h3>
                <div className="space-y-4 text-xs">
                  <div>
                    <span className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Languages</span>
                    <p className="text-slate-500 dark:text-slate-400">Python, Java, HTML5, CSS3, ES6 JavaScript</p>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Database Systems</span>
                    <p className="text-slate-500 dark:text-slate-400">MySQL Server, relational modeling</p>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Development Tools</span>
                    <p className="text-slate-500 dark:text-slate-400">Git, GitHub, VS Code, Workbench, Eclipse, IDLE</p>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Soft Skills</span>
                    <p className="text-slate-500 dark:text-slate-400">Logical Thinking, Adaptability, Active Teamwork</p>
                  </div>
                </div>
              </div>

              {/* Certifications */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-950 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2 flex items-center space-x-2">
                  <Award size={14} className="text-yellow-500" />
                  <span>Certifications</span>
                </h3>
                <div className="space-y-3 text-xs">
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">Cloud Computing</h4>
                    <p className="text-[10px] text-slate-500">NPTEL / SWAYAM Portal</p>
                    <p className="text-slate-500 dark:text-slate-400 mt-0.5">Distributed Systems & virtual clusters</p>
                  </div>
                </div>
              </div>

              {/* Profiles */}
              <div className="space-y-3 print:hidden">
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-950 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
                  Links
                </h3>
                <div className="space-y-2 text-xs">
                  <a
                    href="https://github.com/Priyadharshinivelmurugan"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-2 text-slate-500 hover:text-blue-600 dark:text-slate-400"
                  >
                    <Github size={12} />
                    <span>GitHub Profile</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/priya-dharshini-921a3927b"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-2 text-slate-500 hover:text-blue-600 dark:text-slate-400"
                  >
                    <Linkedin size={12} />
                    <span>LinkedIn Profile</span>
                  </a>
                </div>
              </div>

            </div>

          </div>

        </div>

      </motion.div>
    </div>
  );
}
