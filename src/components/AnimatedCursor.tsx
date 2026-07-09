import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function AnimatedCursor() {
  const [isMobile, setIsMobile] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth springs for tracking lagging motion
  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Check if touch device
    const checkDevice = () => {
      const mobile = window.matchMedia("(max-width: 768px)").matches || "ontouchstart" in window;
      setIsMobile(mobile);
    };

    checkDevice();
    window.addEventListener("resize", checkDevice);

    if (!isMobile) {
      const moveCursor = (e: MouseEvent) => {
        cursorX.set(e.clientX - 10);
        cursorY.set(e.clientY - 10);
      };

      const handleMouseOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        const isClickable = 
          target.tagName === "BUTTON" || 
          target.tagName === "A" || 
          target.closest("a") || 
          target.closest("button") ||
          target.getAttribute("role") === "button";
        
        setIsHovered(!!isClickable);
      };

      window.addEventListener("mousemove", moveCursor);
      window.addEventListener("mouseover", handleMouseOver);

      return () => {
        window.removeEventListener("mousemove", moveCursor);
        window.removeEventListener("mouseover", handleMouseOver);
        window.removeEventListener("resize", checkDevice);
      };
    }

    return () => window.removeEventListener("resize", checkDevice);
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Small dot cursor */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-blue-600 dark:bg-sky-400 pointer-events-none z-50"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      />
      
      {/* Spring trailing ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-blue-600/30 dark:border-sky-400/40 pointer-events-none z-50"
        style={{
          x: springX,
          y: springY,
          width: isHovered ? 40 : 20,
          height: isHovered ? 40 : 20,
          backgroundColor: isHovered ? "rgba(37, 99, 235, 0.05)" : "transparent",
          transform: isHovered ? "translate(-10px, -10px)" : "none",
        }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      />
    </>
  );
}
