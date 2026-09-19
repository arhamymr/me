import React from "react";
import { motion } from "motion/react";
import { useCursor } from "@/src/context/CursorContext";

/**
 * Exact replication of Robbie Tilton's custom circle cursor:
 * - 40px frosted glass circle with 1.5px crisp border and soft ambient shadow
 * - Pressing state shrinks to 34px with subtle shadow compression
 * - Instantaneous 1:1 pointer tracking for tactile precision
 * - Disappears with `hide-on-overlay` (opacity: 0, blur(6px)) when hovering interactive elements
 */
export function CustomCursor() {
  const {
    isHovered,
    isInputHovered,
    isPressing,
    mouseX,
    mouseY,
    isFinePointer,
    isVisible,
  } = useCursor();

  if (!isFinePointer || !isVisible) return null;

  return (
    <div
      id="custom-cursor-layer"
      className="pointer-events-none fixed inset-0 z-[10001] overflow-hidden select-none"
      aria-hidden="true"
    >
      <motion.div
        className="fixed top-0 left-0 backdrop-blur-[4px]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovered ? 0 : isInputHovered ? 2.5 : isPressing ? 34 : 40,
          height: isHovered ? 0 : isInputHovered ? (isPressing ? 18 : 24) : isPressing ? 34 : 40,
          opacity: isHovered ? 0 : 1,
          filter: isHovered ? "blur(6px)" : "blur(0px)",
          scale: isHovered ? 0.3 : 1,
          borderRadius: isInputHovered ? "2px" : "9999px",
          backgroundColor: isInputHovered
            ? "rgb(220, 38, 38)"
            : undefined,
          boxShadow: isInputHovered
            ? "0 0 10px 2px rgba(220, 38, 38, 0.55)"
            : undefined,
        }}
        transition={{
          width: { duration: 0.15, ease: "easeOut" },
          height: { duration: 0.15, ease: "easeOut" },
          opacity: { duration: 0.15, ease: "easeOut" },
          filter: { duration: 0.15, ease: "easeOut" },
          scale: { duration: 0.15, ease: "easeOut" },
          borderRadius: { duration: 0.15, ease: "easeOut" },
          backgroundColor: { duration: 0.15 },
          boxShadow: { duration: 0.15 },
        }}
      >
        {/* Default frosted glass circle styling when not hovering text input */}
        <div
          className={`absolute inset-0 rounded-full border border-white dark:border-white/40 bg-white/70 dark:bg-zinc-200/25 shadow-[0_3px_6px_3px_rgba(9,9,2,0.1)] dark:shadow-[0_3px_8px_3px_rgba(0,0,0,0.4)] transition-opacity duration-150 ${
            isInputHovered ? "opacity-0" : "opacity-100"
          }`}
        >
          {/* Subtle inner press gradient */}
          <div
            className={`absolute inset-0 rounded-full transition-opacity duration-150 bg-black/5 dark:bg-white/10 ${
              isPressing ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
      </motion.div>
    </div>
  );
}
