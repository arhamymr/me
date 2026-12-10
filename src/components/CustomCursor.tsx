import React, { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { useCursor } from "@/src/context/CursorContext";
import { playCursorShrinkSound } from "@/src/lib/soundEffects";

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

  const prevHoveredRef = useRef(false);

  useEffect(() => {
    if (isHovered && !prevHoveredRef.current && !isInputHovered) {
      playCursorShrinkSound();
    }
    prevHoveredRef.current = isHovered;
  }, [isHovered, isInputHovered]);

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
            ? { duration: 0.36, ease: [0.22, 1, 0.36, 1] }
            : { type: "spring", stiffness: 220, damping: 20, mass: 0.6 },
          opacity: isHovered
            ? { duration: 0.16, delay: 0.18, ease: "easeIn" }
            : { duration: 0.12, ease: "easeOut" },
          width: { duration: 0.22, ease: "easeOut" },
          height: { duration: 0.22, ease: "easeOut" },
          borderRadius: { duration: 0.22, ease: "easeOut" },
        }}
      >
        {/* 1. Default frosted glass circle styling with crisp border and center core dot */}
        <div
          className={`absolute inset-0 rounded-full border backdrop-blur-[4px] transition-all duration-150 ${
            isHovered
              ? "border-black/40 dark:border-white/55 bg-white/75 dark:bg-zinc-200/30"
              : "border-black/20 dark:border-white/35 bg-white/60 dark:bg-zinc-200/20"
          } ${isInputHovered ? "opacity-0" : "opacity-100"}`}
        >
          {/* Core dot that condenses as the circle contracts toward center */}
          <motion.div
            animate={{
              scale: isHovered ? 1.25 : 0.4,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className="absolute inset-0 m-auto w-2.5 h-2.5 rounded-full bg-foreground"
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
