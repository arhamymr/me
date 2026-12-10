import React, { createContext, useContext, useState, useEffect } from "react";
import { useMotionValue, useSpring, MotionValue } from "motion/react";
import { playClickSound, unlockAudio } from "@/src/lib/soundEffects";

interface CursorContextType {
  isHovered: boolean;
  isInputHovered: boolean;
  isPressing: boolean;
  setCursorHover: (hovering: boolean) => void;
  setInputHover: (hovering: boolean) => void;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  smoothX: MotionValue<number>;
  smoothY: MotionValue<number>;
  isFinePointer: boolean;
  isVisible: boolean;
}

const CursorContext = createContext<CursorContextType | null>(null);

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isInputHovered, setIsInputHovered] = useState(false);
  const [isPressing, setIsPressing] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  const mouseX = useMotionValue(-150);
  const mouseY = useMotionValue(-150);

  // Spring follower with motion drag: organic fluid lag and momentum
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Only activate custom cursor on devices with fine pointer (mouse / trackpad)
    const mediaQuery = window.matchMedia("(pointer: fine) and (hover: hover)");
    setIsFinePointer(mediaQuery.matches);

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setIsFinePointer(e.matches);
    };

    mediaQuery.addEventListener("change", handleMediaChange);

    if (!mediaQuery.matches) {
      return () => {
        mediaQuery.removeEventListener("change", handleMediaChange);
      };
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
        smoothX.set(e.clientX);
        smoothY.set(e.clientY);
        setIsVisible(true);
      } else {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Check if hovering an editable input / textarea
      const inputEl = target.closest("input, textarea, [contenteditable='true']");
      if (inputEl) {
        const isNonTextInput =
          inputEl instanceof HTMLInputElement &&
          ["button", "submit", "reset", "checkbox", "radio"].includes(inputEl.type);

        if (!isNonTextInput) {
          setIsInputHovered(true);
          setIsHovered(false);
          return;
        }
      }

      // Check for other interactive elements (buttons, links, role='button')
      const interactiveEl = target.closest("a, button, [role='button'], select, .cursor-pointer");
      if (interactiveEl) {
        setIsHovered(true);
        setIsInputHovered(false);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const relatedTarget = e.relatedTarget as HTMLElement | null;

      const inputEl = target.closest("input, textarea, [contenteditable='true']");
      if (inputEl) {
        if (!relatedTarget || !relatedTarget.closest("input, textarea, [contenteditable='true']")) {
          setIsInputHovered(false);
        }
      }

      const interactiveEl = target.closest("a, button, [role='button'], select, .cursor-pointer");
      if (interactiveEl) {
        if (!relatedTarget || !relatedTarget.closest("a, button, [role='button'], select, .cursor-pointer")) {
          setIsHovered(false);
        }
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setIsHovered(false);
      setIsInputHovered(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsPressing(true);
      unlockAudio();
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, [role='button'], select, .cursor-pointer")) {
        playClickSound();
      }
    };
    const handleMouseUp = () => setIsPressing(false);
    const handleKeyDown = () => unlockAudio();

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mousedown", handleMouseDown, { passive: true });
    document.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("keydown", handleKeyDown, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseout", handleMouseOut, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      mediaQuery.removeEventListener("change", handleMediaChange);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [mouseX, mouseY]);

  return (
    <CursorContext.Provider
      value={{
        isHovered,
        isInputHovered,
        isPressing,
        setCursorHover: setIsHovered,
        setInputHover: setIsInputHovered,
        mouseX,
        mouseY,
        smoothX,
        smoothY,
        isFinePointer,
        isVisible,
      }}
    >
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  const context = useContext(CursorContext);
  if (!context) {
    throw new Error("useCursor must be used within a CursorProvider");
  }
  return context;
}
