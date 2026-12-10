import React, { useEffect, useRef, useState } from "react";

interface SkeletonImageProps {
  src: string;
  alt: string;
  containerClassName?: string;
  skeletonAspectClass?: string;
  imgClassName?: string;
}

/**
 * Image component with a skeleton shimmer placeholder while loading
 * and a smooth opacity fade-in once decoded.
 */
export function SkeletonImage({
  src,
  alt,
  containerClassName = "",
  skeletonAspectClass = "aspect-[16/10]",
  imgClassName = "w-full h-auto block object-cover object-top",
}: SkeletonImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setHasError(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div
      className={`relative overflow-hidden ${
        !loaded || hasError ? skeletonAspectClass : ""
      } ${containerClassName}`}
    >
      {/* Skeleton loading placeholder (or static fallback on error) */}
      {(!loaded || hasError) && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-muted/90 dark:bg-zinc-800/80 ${
            !hasError ? "animate-pulse" : ""
          }`}
        >
          {!hasError && (
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-white/40 dark:via-white/10 to-transparent" />
          )}
        </div>
      )}

      {!hasError && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setHasError(true);
            setLoaded(true);
          }}
          className={`${
            loaded
              ? `${imgClassName} opacity-100`
              : "absolute inset-0 w-full h-full object-cover opacity-0"
          } transition-opacity duration-300 ease-out`}
        />
      )}
    </div>
  );
}
