import { GraduationCap, BookOpen, School, Cpu, Code2, Brain, Globe } from "lucide-react";
import { motion } from "motion/react";

const educationData = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "KGiSL Institute of Information Management",
    duration: "2025 – 2027",
    status: "Currently Pursuing",
    description: "Specializing in advanced software design, computer networks, and modern intelligent architectures.",
    icon: GraduationCap,
    score: null,
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "KG College of Arts and Science",
    duration: "2022 – 2025",
    status: "Graduated",
    description: "Deepened core concepts of data structures, database management systems, and programming paradigms.",
    icon: BookOpen,
    score: "70%",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "SVGV Matric Higher Secondary School",
    duration: "2021 – 2022",
    status: "Completed",
    description: "Focused on Computer Science, Mathematics, Physics, and Chemistry streams.",
    icon: School,
    score: "71.5%",
  },
];

const corePassions = [
  { title: "Software Development", desc: "Building scalable, efficient systems using modern languages and clean design patterns.", icon: Code2, color: "text-blue-600 border-blue-500/10 bg-blue-500/5" },
  { title: "Machine Learning", desc: "Analyzing data patterns and designing convolutional neural networks for computer vision.", icon: Brain, color: "text-purple-600 border-purple-500/10 bg-purple-500/5" },
  { title: "Artificial Intelligence", desc: "Exploring intelligent agents, natural language processing, and neural network technologies.", icon: Cpu, color: "text-sky-500 border-sky-500/10 bg-sky-500/5" },
  { title: "Web Development", desc: "Crafting beautiful, reactive full-stack web applications with modern frontend frameworks.", icon: Globe, color: "text-indigo-600 border-indigo-500/10 bg-indigo-500/5" },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-transparent transition-colors duration-300 relative overflow-hidden"
    >
      {/* Soft background glow */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-to-br from-violet-600/5 to-sky-400/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400 mb-2 font-mono">
            GET TO KNOW ME
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            About Me & Education Timeline
          </p>
          <div className="h-1.5 w-16 bg-gradient-to-r from-blue-600 to-violet-600 rounded-full mx-auto mt-4" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: About Text & Focus Areas */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="glass-panel p-8 rounded-3xl shadow-xl space-y-6"
            >
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Designing Code, Building the Future
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                I am <span className="font-semibold text-blue-600 dark:text-sky-400">Priyadharshini V</span>, currently pursuing my Master of Computer Applications (MCA) at KGiSL Institute of Information Management.
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                I completed my Bachelor of Computer Applications (BCA) from KG College of Arts and Science with a score of 70%. My academic path has equipped me with profound critical thinking and a solid base in tech design.
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                I am extremely passionate about computer science, artificial intelligence, and building smart software tools. I enjoy learning new libraries, frameworks, and tools to create state-of-the-art solutions that improve business systems.
              </p>
            </motion.div>

            {/* Passion cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {corePassions.map((passion, index) => {
                const Icon = passion.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`p-5 rounded-2xl border glass-panel transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}
                  >
                    <div className={`p-3 rounded-xl w-fit ${passion.color}`}>
                      <Icon size={20} />
                    </div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white mt-4">
                      {passion.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed font-light">
                      {passion.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Vertical Timeline */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="glass-panel p-8 rounded-3xl shadow-xl"
            >
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center space-x-3">
                <GraduationCap className="text-blue-600 dark:text-sky-400" size={26} />
                <span>Education Journey</span>
              </h3>

              <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-100 dark:border-slate-800 space-y-12">
                {educationData.map((edu, index) => {
                  const Icon = edu.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.15 }}
                      className="relative"
                    >
                      {/* Timeline circle node */}
                      <div className="absolute -left-[39px] sm:-left-[47px] top-1.5 p-2 rounded-full border border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-md text-blue-600 dark:text-sky-400 z-10 transition-transform duration-300 hover:scale-110">
                        <Icon size={16} />
                      </div>

                      {/* Content Card */}
                      <div className="space-y-2 group">
                        {/* Title and year row */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <h4 className="text-base font-bold text-slate-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                            {edu.degree}
                          </h4>
                          <span className="text-xs font-semibold text-blue-600 dark:text-sky-400 px-3 py-1 bg-blue-500/5 border border-blue-500/10 rounded-full w-fit">
                            {edu.duration}
                          </span>
                        </div>

                        {/* Institution */}
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                          {edu.institution}
                        </p>

                        {/* Optional Score / Grade Badge */}
                        {edu.score && (
                          <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-emerald-500/5 border border-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                            <span>Score:</span>
                            <span className="font-bold">{edu.score}</span>
                          </div>
                        )}

                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                          {edu.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
