"use client";

import { motion } from "framer-motion";

interface AvailableBadgeProps {
  text: string;
}

export default function AvailableBadge({ text }: AvailableBadgeProps) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-xs font-medium">
      <motion.span 
        className="w-2 h-2 rounded-full bg-green-500"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      {text}
    </div>
  );
}
