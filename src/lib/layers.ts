import type { CSSProperties } from "react";

/** Cor de fundo e de texto da camada, usadas no CSS como `--c` e `--t`. */
export const layerStyle = (index: number) =>
  ({ "--c": `var(--c${index})`, "--t": `var(--t${index})` }) as CSSProperties;
