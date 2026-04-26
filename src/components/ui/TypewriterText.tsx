"use client";

import { useState, useEffect } from "react";

interface TypewriterTextProps {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
}

export default function TypewriterText({
  words,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 2000,
}: TypewriterTextProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (words.length === 0) return;

    const word = words[currentWordIndex];
    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && currentText === word) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);
    } else if (isDeleting && currentText.length === 0) {
      timer = setTimeout(() => {
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
        setIsDeleting(false);
      }, typingSpeed);
    } else {
      timer = setTimeout(() => {
        setCurrentText((prev) => {
          if (isDeleting) return prev.slice(0, -1);
          return word.substring(0, prev.length + 1);
        });

        if (isDeleting && currentText.length <= 1) {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      }, isDeleting ? deletingSpeed : typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span className="inline-flex items-center min-h-[1em]">
      <span className="font-mono text-[var(--text-primary)] whitespace-nowrap">{currentText || "\u00A0"}</span>
      <span className="inline-block w-2 h-6 ml-1 bg-[var(--text-primary)] animate-blink" />
    </span>
  );
}
