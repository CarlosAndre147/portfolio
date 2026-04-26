import type { Skill } from "@/lib/types";
import * as SiIcons from "react-icons/si";
import * as FaIcons from "react-icons/fa";

interface SkillBadgeProps {
  skill: Skill;
}

export default function SkillBadge({ skill }: SkillBadgeProps) {
  // Try to find icon in Si, then Fa
  const siIcons = SiIcons as unknown as Record<string, React.ElementType>;
  const faIcons = FaIcons as unknown as Record<string, React.ElementType>;
  
  const IconComponent = siIcons[skill.icon] || faIcons[skill.icon];

  return (
    <div className="flex items-center gap-3 p-3 bg-[var(--surface)] border border-[var(--border-color)] rounded-lg hover:border-[var(--border-hover)] transition-colors group">
      {IconComponent && (
        <IconComponent className="text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors text-xl" />
      )}
      <span className="font-mono text-sm text-[var(--text-primary)]">
        {skill.name}
      </span>
    </div>
  );
}
