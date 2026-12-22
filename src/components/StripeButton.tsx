import type { ComponentProps, ReactNode } from "react";

export type ButtonState = "idle" | "busy" | "done";

interface StripeButtonProps extends ComponentProps<"button"> {
  state: ButtonState;
  idle: ReactNode;
  busy?: string;
  done: string;
}

/**
 * Botão que confirma a ação nele mesmo: as cinco faixas atravessam, o texto
 * troca atrás delas e o visto é desenhado.
 */
export default function StripeButton({
  state,
  idle,
  busy,
  done,
  className = "",
  ...props
}: StripeButtonProps) {
  return (
    <button type="button" className={`btn ${className}`} data-state={state} {...props}>
      <span className="btn-face">
        <span className="btn-label" data-for="idle" aria-hidden={state !== "idle"}>
          {idle}
        </span>
        {busy && (
          <span className="btn-label" data-for="busy" aria-hidden={state !== "busy"}>
            {busy}
          </span>
        )}
        <span className="btn-label" data-for="done" aria-hidden={state !== "done"}>
          <svg viewBox="0 0 24 24" width="1.15em" height="1.15em" aria-hidden="true">
            <path d="M4 12.500L10 18.500L20.500 6" pathLength={1} />
          </svg>
          {done}
        </span>
      </span>
      <span className="btn-stripes" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <i key={i} style={{ background: `var(--c${i})` }} />
        ))}
      </span>
    </button>
  );
}
