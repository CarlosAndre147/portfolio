"use client";
import { useParallax as useRSPParallax } from "react-scroll-parallax";
import { useEffect, useState } from "react";
type TranslateY = [number, number];
function shouldDisableParallax(): boolean {
  if (typeof window === "undefined") return true;
  return (
    window.matchMedia("(max-width: 768px)").matches ||
    window.matchMedia("(pointer: coarse)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
/**
 * Parallax translateY on scroll (react-scroll-parallax).
 * Disabled on mobile (≤768px), coarse pointer, or prefers-reduced-motion.
 */
export function useParallax<T extends HTMLElement>(translateY: TranslateY = [0, -80]) {
  const [disabled, setDisabled] = useState(true);
  useEffect(() => {
    const update = () => setDisabled(shouldDisableParallax());
    update();
    const m1 = window.matchMedia("(max-width: 768px)");
    const m2 = window.matchMedia("(pointer: coarse)");
    const m3 = window.matchMedia("(prefers-reduced-motion: reduce)");
    m1.addEventListener("change", update);
    m2.addEventListener("change", update);
    m3.addEventListener("change", update);
    return () => {
      m1.removeEventListener("change", update);
      m2.removeEventListener("change", update);
      m3.removeEventListener("change", update);
    };
  }, []);
  const parallax = useRSPParallax<T>({
    translateY,
    disabled,
  });
  return {
    ...parallax,
    parallaxActive: !disabled,
  };
}
