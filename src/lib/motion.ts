export const EASE_OUT = "cubic-bezier(.23,1,.32,1)";
export const EASE_IN_OUT = "cubic-bezier(.77,0,.175,1)";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
