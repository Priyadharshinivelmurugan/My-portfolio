import { motion } from "motion/react";

export default function ParticlesBg() {
  const shapes = [
    { size: "w-72 h-72", color: "bg-blue-400/20 dark:bg-blue-600/10", top: "10%", left: "5%", delay: 0, duration: 15 },
    { size: "w-96 h-96", color: "bg-purple-400/20 dark:bg-purple-600/10", top: "45%", left: "75%", delay: 2, duration: 20 },
    { size: "w-64 h-64", color: "bg-sky-400/20 dark:bg-sky-600/10", top: "75%", left: "15%", delay: 4, duration: 18 },
    { size: "w-80 h-80", color: "bg-indigo-400/15 dark:bg-indigo-600/5", top: "20%", left: "60%", delay: 1, duration: 22 },
  ];

  return (
    <div id="particles-bg" className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {shapes.map((shape, index) => (
        <motion.div
          key={index}
          className={`absolute rounded-full filter blur-3xl ${shape.size} ${shape.color}`}
          style={{
            top: shape.top,
            left: shape.left,
          }}
          animate={{
            x: [0, 50, -30, 0],
            y: [0, -60, 40, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
            delay: shape.delay,
          }}
        />
      ))}
    </div>
  );
}
