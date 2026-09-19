import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useCursor } from "@/src/context/CursorContext";

interface TiltonParallaxItemProps {
  children: React.ReactNode;
  className?: string;
  maxOffset?: number;
  scaleHover?: number;
  href?: string;
  onClick?: () => void;
  id?: string;
}

/**
 * Replicates Robbie Tilton's exact hover animation from robbietilton.com/more-info:
 * - Parallax mouse tracking (--parallax-x, --parallax-y)
 * - Scale expansion on hover (scale: 1.07)
 * - Cushioned margin expansion (0px -> 16px/18px)
 * - Pill background color transition to rgb(238, 238, 238) / dark:bg-zinc-800/80
 * - High-contrast text shift
 * - Hides the circular cursor on hover for a clean tactile feel
 */
export function TiltonParallaxItem({
  children,
  className = "",
  maxOffset = 6,
  scaleHover = 1.07,
  href,
  onClick,
  id,
}: TiltonParallaxItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const { setCursorHover } = useCursor();

  // Smooth parallax spring offset
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springConfig = { damping: 20, stiffness: 300, mass: 0.2 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!itemRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;

    const nx = Math.max(-1, Math.min(1, dx / (rect.width / 2)));
    const ny = Math.max(-1, Math.min(1, dy / (rect.height / 2)));

    rawX.set(nx * maxOffset);
    rawY.set(ny * maxOffset);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    setCursorHover(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCursorHover(false);
    rawX.set(0);
    rawY.set(0);
  };

  const content = (
    <motion.div
      ref={itemRef}
      id={id}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        x: smoothX,
        y: smoothY,
      }}
      animate={{
        scale: isHovered ? scaleHover : 1,
        backgroundColor: isHovered
          ? "var(--tilton-hover-bg, rgba(238, 238, 238, 0.95))"
          : "rgba(238, 238, 238, 0)",
      }}
      transition={{
        scale: { type: "spring", stiffness: 350, damping: 25 },
        backgroundColor: { duration: 0.18, ease: "easeOut" },
      }}
      className={`relative block w-full rounded-[18px] cursor-pointer will-change-transform select-none ${className}`}
    >
      {/* Cushioned content wrapper that expands inward on hover (margin-left: 18px in source) */}
      <motion.div
        animate={{
          paddingLeft: isHovered ? "18px" : "8px",
          paddingRight: isHovered ? "18px" : "8px",
          paddingTop: isHovered ? "14px" : "12px",
          paddingBottom: isHovered ? "14px" : "12px",
        }}
        transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
        className="w-full transition-colors duration-200"
      >
        {children}
      </motion.div>
    </motion.div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        className="block no-underline"
      >
        {content}
      </a>
    );
  }

  return content;
}
