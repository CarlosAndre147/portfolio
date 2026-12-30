/** Background and text colour of the layer, used in the CSS as `--c` and `--t`. */
export const layerStyle = (index: number) => `--c:var(--c${index});--t:var(--t${index})`;
