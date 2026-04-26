"use client";

import { useState } from "react";
import { FiCopy, FiCheck } from "react-icons/fi";

interface CopyEmailButtonProps {
  email: string;
  copyText: string;
  defaultText: string;
  className?: string;
  iconSize?: number;
}

export default function CopyEmailButton({
  email,
  copyText,
  defaultText,
  className = "",
  iconSize = 18,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copyToClipboard}
      className={`p-2.5 rounded-lg bg-[var(--surface)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-primary)] transition-all shrink-0 ${className}`}
      aria-label={copied ? copyText : defaultText}
      title={copied ? copyText : defaultText}
    >
      {copied ? <FiCheck className="text-green-500" size={iconSize} /> : <FiCopy size={iconSize} />}
    </button>
  );
}
