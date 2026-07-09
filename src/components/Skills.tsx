import { useState } from "react";
import { Terminal, Database, Wrench, Sparkles, BrainCircuit, HeartHandshake, Eye } from "lucide-react";
import { motion } from "motion/react";

interface SkillItem {
  name: string;
  percentage: number;
  color: string;
  accentColor: string;
}

const programmingSkills: SkillItem[] = [
  { name: "Python", percentage: 90, color: "stroke-blue-500", accentColor: "bg-blue-500/10 text-blue-600 dark:text-sky-400" },
  { name: "Java", percentage: 75, color: "stroke-amber-600", accentColor: "bg-amber-500/10 text-amber-600" },
];

const webDatabaseSkills: SkillItem[] = [
  { name: "HTML", percentage: 95, color: "stroke-orange-500", accentColor: "bg-orange-500/10 text-orange-500" },
  { name: "CSS", percentage: 85, color: "stroke-blue-600", accentColor: "bg-blue-600/10 text-blue-600" },
  { name: "MySQL", percentage: 80, color: "stroke-emerald-500", accentColor: "bg-emerald-500/10 text-emerald-500" },
];

const tools = [
  { name: "Git", desc: "Version Control", level: "Intermediate" },
  { name: "GitHub", desc: "Collaborative Code Hosting", level: "Intermediate" },
  { name: "VS Code", desc: "Primary IDE & Extensions", level: "Expert" },
  { name: "MySQL Workbench", desc: "Schema Designer & Query Runner", level: "Advanced" },
  { name: "Eclipse", desc: "Java Software Development", level: "Intermediate" },
  { name: "IDLE", desc: "Python Compiler & Scripts", level: "Advanced" },
];

const softSkills = [
  { name: "Logical Thinking", desc: "Excellent mathematical approach to debugging and architectural algorithms.", icon: BrainCircuit },
  { name: "Adaptability", desc: "Strong capability to master emerging frameworks and fit shifting constraints.", icon: Sparkles },
  { name: "Teamwork", desc: "Proactive collaborator in college labs, hackathons, and projects.", icon: HeartHandshake },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState<"technical" | "tools" | "soft">("technical");

  return (
    <section
      id="skills"
      className="py-24 bg-transparent transition-colors duration-300 relative overflow-hidden"
    >
      {/* Grid pattern */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none z-0" />
      
      {/* Ambient blob */}
      <div className="absolute top-1/2 left-1/4 w-[350px] h-[350px] bg-blue-500/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400 mb-2 font-mono">
            TECHNICAL & INTERPERSONAL
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            My Expertise & Tools
          </p>
          <div className="h-1.5 w-16 bg-gradient-to-r from-blue-600 to-violet-600 rounded-full mx-auto mt-4" />
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 shadow-sm">
            <button
              onClick={() => setActiveTab("technical")}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "technical"
                  ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-sky-400 shadow-md"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              Core Technical
            </button>
            <button
              onClick={() => setActiveTab("tools")}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "tools"
                  ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-sky-400 shadow-md"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              Development Tools
            </button>
            <button
              onClick={() => setActiveTab("soft")}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "soft"
                  ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-sky-400 shadow-md"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
              }`}
            >
              Soft Skills
            </button>
          </div>
        </div>

        {/* Tab Content Panels */}
        <div className="min-h-[400px]">
          {activeTab === "technical" && (
            <div className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Programming Section */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="glass-panel p-8 rounded-3xl shadow-lg border border-slate-200/50 dark:border-slate-800"
                >
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-8 flex items-center space-x-2.5">
                    <Terminal size={20} className="text-blue-600" />
                    <span>Programming Languages</span>
                  </h3>
                  <div className="flex flex-wrap justify-around gap-8">
                    {programmingSkills.map((skill, index) => (
                      <SkillCircle key={skill.name} skill={skill} index={index} />
                    ))}
                  </div>
                </motion.div>

                {/* Web & Database Section */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="glass-panel p-8 rounded-3xl shadow-lg border border-slate-200/50 dark:border-slate-800"
                >
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-8 flex items-center space-x-2.5">
                    <Database size={20} className="text-violet-600" />
                    <span>Web Technologies & DB</span>
                  </h3>
                  <div className="flex flex-wrap justify-around gap-8">
                    {webDatabaseSkills.map((skill, index) => (
                      <SkillCircle key={skill.name} skill={skill} index={index + 2} />
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Progress bars view below for visual density */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 glass-panel p-8 rounded-3xl shadow-md border border-slate-200/40">
                <div className="space-y-6">
                  <SkillProgressBar name="Python Development" percentage={90} color="bg-blue-500" />
                  <SkillProgressBar name="Java SE/Core" percentage={75} color="bg-amber-500" />
                </div>
                <div className="space-y-6">
                  <SkillProgressBar name="MySQL Database Architectures" percentage={80} color="bg-emerald-500" />
                  <SkillProgressBar name="Modern HTML5 / CSS3 Layouts" percentage={90} color="bg-sky-400" />
                </div>
              </div>
            </div>
          )}

          {activeTab === "tools" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {tools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ y: -5 }}
                  className="glass-panel p-6 rounded-2xl shadow-md border border-slate-200/50 dark:border-slate-800/80 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <h4 className="text-base font-bold text-slate-800 dark:text-white">{tool.name}</h4>
                      <span className="text-[10px] font-semibold text-blue-600 dark:text-sky-400 bg-blue-500/5 border border-blue-500/10 px-2 py-0.5 rounded-full">
                        {tool.level}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-light">{tool.desc}</p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/50 flex items-center space-x-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    <Wrench size={12} />
                    <span>Verified Utility Tool</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === "soft" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {softSkills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="glass-panel p-8 rounded-3xl shadow-lg border border-slate-200/50 dark:border-slate-800/80 text-center flex flex-col items-center justify-center space-y-4"
                  >
                    <div className="p-4 bg-gradient-to-br from-blue-600 to-violet-600 text-white rounded-2xl shadow-md">
                      <Icon size={24} />
                    </div>
                    <h4 className="text-lg font-bold text-slate-800 dark:text-white">{skill.name}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                      {skill.desc}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </div>

      </div>
    </section>
  );
}

// Circular progress bar subcomponent
function SkillCircle({ skill, index }: { skill: SkillItem; index: number; key?: string }) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (skill.percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center space-y-3 p-4">
      <div className="relative w-28 h-28 flex items-center justify-center">
        {/* SVG Circle */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="56"
            cy="56"
            r={radius}
            className="stroke-slate-100 dark:stroke-slate-800"
            strokeWidth="6"
            fill="transparent"
          />
          <motion.circle
            cx="56"
            cy="56"
            r={radius}
            className={`${skill.color}`}
            strokeWidth="6"
            fill="transparent"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: strokeDashoffset }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: index * 0.1, ease: "easeOut" }}
          />
        </svg>

        {/* Text Inside */}
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-lg font-bold text-slate-800 dark:text-white font-mono">
            {skill.percentage}%
          </span>
        </div>
      </div>
      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
        {skill.name}
      </span>
    </div>
  );
}

// Progress bar row subcomponent
function SkillProgressBar({ name, percentage, color }: { name: string; percentage: number; color: string }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{name}</span>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">{percentage}%</span>
      </div>
      <div className="h-2 w-full bg-slate-100 dark:bg-slate-800/80 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className={`h-full rounded-full ${color}`}
        />
      </div>
    </div>
  );
}
