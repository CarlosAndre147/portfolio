"use client";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { createElement, type ReactNode } from "react";
import {
  createFadeIn,
  createFadeLeft,
  createFadeRight,
  createFadeUp,
  createScaleIn,
  createStaggerContainer,
  defaultViewport,
} from "@/lib/animations";
import { useAnimationDuration } from "@/hooks/useAnimationDuration";
const motionTags = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  span: motion.span,
  p: motion.p,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
} as const;
export type AnimatedTag = keyof typeof motionTags;
type VariantName = "fadeUp" | "fadeLeft" | "fadeRight" | "fadeIn" | "scaleIn";
type AnimatedSectionProps = {
  children: ReactNode;
  variant?: VariantName;
  as?: AnimatedTag;
  delay?: number;
  className?: string;
  initiallyVisible?: boolean;
} & Omit<HTMLMotionProps<"div">, "children" | "initial" | "animate" | "whileInView" | "variants">;
function pickVariant(variant: VariantName, duration: number, delay: number) {
  switch (variant) {
    case "fadeLeft":
      return createFadeLeft(duration, delay);
    case "fadeRight":
      return createFadeRight(duration, delay);
    case "fadeIn":
      return createFadeIn(duration, delay);
    case "scaleIn":
      return createScaleIn(duration, delay);
    default:
      return createFadeUp(duration, delay);
  }
}
export default function AnimatedSection({
  children,
  variant = "fadeUp",
  as = "div",
  delay = 0,
  className,
  initiallyVisible = false,
  ...rest
}: AnimatedSectionProps) {
  const reduceMotion = useReducedMotion();
  const duration = useAnimationDuration();
  const variants = pickVariant(variant, duration, delay);
  const Motion = motionTags[as] ?? motion.div;
  if (reduceMotion) {
    return createElement(as, { className }, children);
  }
  if (initiallyVisible) {
    return (
      <Motion
        className={className}
        variants={variants}
        initial="hidden"
        animate="visible"
        {...rest}
      >
        {children}
      </Motion>
    );
  }
  return (
    <Motion
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      {...rest}
    >
      {children}
    </Motion>
  );
}
type StaggerGroupProps = {
  className?: string;
  children: ReactNode;
};
export function StaggerGroup({ className, children }: StaggerGroupProps) {
  const reduceMotion = useReducedMotion();
  const staggerAmt = reduceMotion ? 0 : 0.1;
  const container = createStaggerContainer(staggerAmt);
  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
    >
      {children}
    </motion.div>
  );
}
type StaggerItemProps = {
  className?: string;
  children: ReactNode;
  variant?: "fadeUp" | "fadeLeft";
};
export function StaggerItem({ className, children, variant = "fadeUp" }: StaggerItemProps) {
  const reduceMotion = useReducedMotion();
  const duration = useAnimationDuration();
  const variants =
    variant === "fadeLeft" ? createFadeLeft(duration, 0) : createFadeUp(duration, 0);
  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div variants={variants} className={className}>
      {children}
    </motion.div>
  );
}
