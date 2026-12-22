/** Altura da tela, de 0 a 1, em que a pessoa provavelmente está lendo. */
const EYE = 0.4;

interface Place {
  index: number;
  /** Quanto do bloco já passou dessa altura, de 0 a 1. */
  ratio: number;
}

const blocks = () =>
  Array.from(document.querySelectorAll<HTMLElement>("main :is(section, article, li, div), footer"));

/**
 * Bloco que está sendo lido agora. As duas línguas têm os mesmos blocos na
 * mesma ordem, só que com alturas diferentes, então guardar pixels não serve.
 */
export function readPlace(): Place | null {
  if (window.scrollY < 40) return null;
  const eye = window.innerHeight * EYE;
  let place: Place | null = null;
  blocks().forEach((block, index) => {
    const { top, height } = block.getBoundingClientRect();
    // O último que contém o ponto é o mais interno.
    if (top <= eye && top + height > eye) place = { index, ratio: (eye - top) / height };
  });
  return place;
}

export function restorePlace({ index, ratio }: Place) {
  const block = blocks()[index];
  if (!block) return;
  const { top, height } = block.getBoundingClientRect();
  const y = window.scrollY + top + height * ratio - window.innerHeight * EYE;
  window.scrollTo({ top: y, behavior: "instant" });
}
