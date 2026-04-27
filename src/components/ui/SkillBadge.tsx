"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Skill } from "@/lib/types";
import {
  SiTypescript,
  SiJavascript,
  SiOpenjdk,
  SiPhp,
  SiPostgresql,
  SiNextdotjs,
  SiReact,
  SiNestjs,
  SiNodedotjs,
  SiVuedotjs,
  SiMysql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiDocker,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

interface SkillBadgeProps {
  skill: Skill;
}

const skillIcons = {
  SiTypescript,
  SiJavascript,
  SiOpenjdk,
  SiPhp,
  SiPostgresql,
  SiNextdotjs,
  SiReact,
  SiNestjs,
  SiNodedotjs,
  SiVuedotjs,
  SiMysql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiDocker,
  FaAws,
} as const;

export default function SkillBadge({ skill }: SkillBadgeProps) {
  const IconComponent = skillIcons[skill.icon as keyof typeof skillIcons];
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={reduceMotion ? undefined : { scale: 1.08 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      className="flex items-center gap-3 p-3 bg-[var(--surface)] border border-[var(--border-color)] rounded-lg hover:border-[var(--border-hover)] transition-colors group"
    >
      {IconComponent && (
        <IconComponent className="text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors text-xl" />
      )}
      <span className="font-mono text-sm text-[var(--text-primary)]">{skill.name}</span>
    </motion.div>
  );
}
