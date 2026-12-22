"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import StripeButton from "./StripeButton";
import { burst } from "@/lib/burst";

interface CopyEmailProps {
  email: string;
  label: string;
  copiedLabel: string;
  className?: string;
  /** Mostra o endereço no lugar do texto quando a tela tem espaço. */
  showAddress?: boolean;
}

async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export default function CopyEmail({
  email,
  label,
  copiedLabel,
  className,
  showAddress = false,
}: CopyEmailProps) {
  const [state, setState] = useState<"idle" | "done">("idle");
  // Sem permissão para copiar, o botão mostra o próprio endereço.
  const [blocked, setBlocked] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleClick = async (event: MouseEvent<HTMLButtonElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    // Pelo teclado o clique vem sem posição, então parte do meio do botão.
    const byKeyboard = event.detail === 0;
    const x = byKeyboard ? box.left + box.width / 2 : event.clientX;
    const y = byKeyboard ? box.top + box.height / 2 : event.clientY;

    if (!(await copy(email))) {
      setBlocked(true);
      return;
    }
    setBlocked(false);
    setState("done");
    burst(x, y);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2400);
  };

  return (
    <>
      <StripeButton
        state={state}
        idle={
          showAddress && !blocked ? (
            <>
              <span className="address">{email}</span>
              <span className="address-short">{label}</span>
            </>
          ) : blocked ? (
            email
          ) : (
            label
          )
        }
        done={copiedLabel}
        className={className}
        data-blocked={blocked || undefined}
        aria-label={showAddress && state === "idle" ? `${label}, ${email}` : undefined}
        onClick={handleClick}
      />
      <span className="sr-only" role="status">
        {state === "done" ? copiedLabel : ""}
      </span>
    </>
  );
}
