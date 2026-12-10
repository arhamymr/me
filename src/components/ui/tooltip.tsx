import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

interface TooltipProps {
  content: string;
  children: React.ReactNode;
  side?: "top" | "bottom";
  align?: "center" | "start" | "end";
  className?: string;
}

/**
 * Lightweight animated tooltip with configurable placement and alignment.
 */
export function Tooltip({
  content,
  children,
  side = "top",
  align = "center",
  className = "",
}: TooltipProps) {
  const [open, setOpen] = useState(false);
  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  const handleMouseEnter = () => {
    clearTimer();
    timerRef.current = window.setTimeout(() => setOpen(true), 120);
  };

  const handleMouseLeave = () => {
    clearTimer();
    setOpen(false);
  };

  const verticalPos =
    side === "top" ? "bottom-full mb-2" : "top-full mt-2";

  const alignPos =
    align === "start"
      ? "left-0"
      : align === "end"
      ? "right-0"
      : "left-1/2 -translate-x-1/2";

  const initialY = side === "top" ? 4 : -4;

  return (
    <span
      className={`relative inline-flex items-center ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      <AnimatePresence>
        {open && content && (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: initialY, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: initialY, scale: 0.96 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className={`pointer-events-none absolute z-50 ${verticalPos} ${alignPos} rounded-md bg-zinc-900 dark:bg-zinc-100 px-2.5 py-1 text-[11px] font-mono text-zinc-50 dark:text-zinc-900 shadow-sm whitespace-nowrap select-none`}
          >
            {content}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
