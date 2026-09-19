import React from "react";
import { motion } from "motion/react";
import { useCursor } from "@/src/context/CursorContext";

/**
 * Custom circle cursor:
 * - 40px frosted glass circle with crisp border (no shadow)
 * - Smooth spring drag tracking with pointer
 * - "Absorb to element" animation: On button hover, the circle rapidly shrinks to a dot and gets absorbed into the element (scale & opacity to 0)
 * - On leaving, springs out from the element back into the 40px circle
 * - Precision vertical text caret animation when hovering text inputs
 * - Tactile compression on click/press
 */
export function CustomCursor() {
  const {
    isHovered,
    isInputHovered,
    isPressing,
    smoothX,
    smoothY,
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
        className="fixed top-0 left-0"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isInputHovered ? 2.5 : 40,
          height: isInputHovered ? (isPressing ? 18 : 24) : 40,
          borderRadius: isInputHovered ? "2px" : "9999px",
          scale: isHovered
            ? 0
            : isPressing
            ? 0.85
            : 1,
          opacity: isHovered
            ? 0
            : 1,
        }}
        transition={{
          scale: isHovered
            ? { duration: 0.28, ease: [0.25, 1, 0.5, 1] }
            : { type: "spring", stiffness: 175, damping: 18, mass: 0.6 },
          opacity: isHovered
            ? { duration: 0.28, ease: "easeIn" }
            : { duration: 0.05, ease: "easeOut" },
          width: { duration: 0.22, ease: "easeOut" },
          height: { duration: 0.22, ease: "easeOut" },
          borderRadius: { duration: 0.22, ease: "easeOut" },
        }}
      >
        {/* 1. Default frosted glass circle styling with crisp border and center core dot */}
        <div
          className={`absolute inset-0 rounded-full border border-black/20 dark:border-white/35 bg-white/60 dark:bg-zinc-200/20 backdrop-blur-[4px] transition-opacity duration-150 ${
            isInputHovered ? "opacity-0" : "opacity-100"
          }`}
        >
          {/* Core dot that condenses as the circle contracts toward center */}
          <div
            className={`absolute inset-0 m-auto w-2 h-2 rounded-full bg-foreground transition-opacity duration-100 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />
          {/* Subtle inner press gradient */}
          <div
            className={`absolute inset-0 rounded-full transition-opacity duration-150 bg-black/5 dark:bg-white/10 ${
              isPressing ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>

        {/* 2. Text caret state on input/textarea hover */}
        <div
          className={`absolute inset-0 rounded-[2px] bg-accent transition-opacity duration-150 ${
            isInputHovered ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        />
      </motion.div>
    </div>
  );
}
