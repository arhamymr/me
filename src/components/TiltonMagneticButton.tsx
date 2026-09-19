import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useCursor } from "@/src/context/CursorContext";

interface TiltonMagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  maxOffset?: number;
  scaleHover?: number;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  target?: string;
  rel?: string;
}

/**
 * Replicates Robbie Tilton's magnetic button/link animation:
 * - Parallax translation based on cursor position relative to center
 * - Scale on hover with spring physics
 * - Seamless cursor hide-on-overlay interaction
 */
export function TiltonMagneticButton({
  children,
  className = "",
  maxOffset = 6,
  scaleHover = 1.06,
  href,
  onClick,
  target,
  rel,
}: TiltonMagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { setCursorHover } = useCursor();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springConfig = { damping: 18, stiffness: 320, mass: 0.2 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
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
    setCursorHover(true);
  };

  const handleMouseLeave = () => {
    setCursorHover(false);
    rawX.set(0);
    rawY.set(0);
  };

  const element = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ x: smoothX, y: smoothY }}
      whileHover={{ scale: scaleHover }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={`inline-flex items-center will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className="inline-block no-underline"
      >
        {element}
      </a>
    );
  }

  return element;
}
