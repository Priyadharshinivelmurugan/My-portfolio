import { Award, CheckCircle, ShieldCheck, ExternalLink, Calendar, BookOpen } from "lucide-react";
import { motion } from "motion/react";

const certifications = [
  {
    title: "NPTEL Cloud Computing Certification",
    issuer: "NPTEL (National Programme on Technology Enhanced Learning)",
    partner: "IIT Kharagpur / Ministry of Education, Govt. of India",
    topics: ["Cloud Computing Concepts", "Distributed Systems", "Virtualization Models", "SLA & Cloud Security", "Fog & Edge Computing"],
    date: "Completed",
    id: "NPTEL2025CC01",
  }
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-24 bg-transparent transition-colors duration-300 relative overflow-hidden"
    >
      {/* Decorative gradients */}
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-gradient-to-tr from-blue-600/5 to-transparent rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400 mb-2 font-mono">
            ACADEMIC CREDENTIALS
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Certifications & Training
          </p>
          <div className="h-1.5 w-16 bg-gradient-to-r from-blue-600 to-violet-600 rounded-full mx-auto mt-4" />
        </div>

        {/* Certifications Layout */}
        <div className="max-w-4xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel p-8 sm:p-10 rounded-3xl shadow-xl hover:shadow-2xl hover:shadow-blue-500/5 border border-slate-200/50 dark:border-slate-800 transition-all group relative overflow-hidden"
            >
              {/* Background watermark icon */}
              <Award size={200} className="absolute -right-12 -bottom-12 text-slate-100/30 dark:text-slate-800/20 pointer-events-none transform rotate-12 transition-transform duration-500 group-hover:scale-105" />

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative z-10">
                
                {/* Left Badge (3 cols) */}
                <div className="md:col-span-3 flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-blue-600 to-violet-600 rounded-2xl shadow-lg text-white">
                  <Award size={48} className="animate-bounce" />
                  <span className="text-xs font-bold uppercase tracking-widest mt-4">NPTEL</span>
                  <span className="text-[10px] opacity-80 mt-1">SWAYAM Portal</span>
                </div>

                {/* Right Info (9 cols) */}
                <div className="md:col-span-9 space-y-6">
                  <div className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                        {cert.title}
                      </h3>
                      <span className="text-[10px] font-semibold tracking-wider uppercase text-blue-600 dark:text-sky-400 px-2.5 py-1 bg-blue-500/5 border border-blue-500/10 rounded-full w-fit">
                        Credentials Verified
                      </span>
                    </div>

                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      Issued By: <span className="font-bold text-blue-600 dark:text-sky-400">{cert.issuer}</span>
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Coordinated with: <span className="font-medium">{cert.partner}</span>
                    </p>
                  </div>

                  {/* Syllabus / Topics Section */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center space-x-1.5">
                      <BookOpen size={12} />
                      <span>Syllabus & Core Areas Covered</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {cert.topics.map((topic) => (
                        <span
                          key={topic}
                          className="text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 px-3 py-1.5 rounded-xl shadow-sm flex items-center space-x-1.5"
                        >
                          <CheckCircle size={12} className="text-emerald-500" />
                          <span>{topic}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Meta row */}
                  <div className="pt-6 border-t border-slate-100 dark:border-slate-800/60 flex flex-wrap gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <div className="flex items-center space-x-1.5">
                      <Calendar size={14} />
                      <span>Status: {cert.date}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <ShieldCheck size={14} className="text-emerald-500" />
                      <span>ID: {cert.id}</span>
                    </div>
                  </div>

                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
