"use client";

import { motion, type Variants, useReducedMotion } from "framer-motion";
import { type ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
  initiallyVisible?: boolean;
}

const directionOffsets = {
  up: { y: 16 },
  down: { y: -16 },
  left: { x: 16 },
  right: { x: -16 },
};

export default function FadeIn({
  children,
  direction = "up",
  delay = 0,
  duration = 0.4,
  className,
  once = true,
  initiallyVisible = false,
}: FadeInProps) {
  const reduceMotion = useReducedMotion();
  const offset = directionOffsets[direction];

  const variants: Variants = {
    hidden: {
      opacity: 0,
      ...offset,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };

  return (
    <motion.div
      variants={variants}
      initial={reduceMotion || initiallyVisible ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={reduceMotion ? undefined : { once, amount: 0.2 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
