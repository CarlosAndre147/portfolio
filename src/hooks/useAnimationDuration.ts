"use client";
import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { getDuration } from "@/lib/animations";
export function useAnimationDuration(): number {
  const reduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return getDuration(reduceMotion ?? false, isMobile);
}
