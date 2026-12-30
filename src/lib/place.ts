/** Height of the screen, from 0 to 1, where the person is probably reading. */
const EYE = 0.4;

interface Place {
  index: number;
  /** How much of the block has gone past that height, from 0 to 1. */
  ratio: number;
}

const blocks = () =>
  Array.from(document.querySelectorAll<HTMLElement>("main :is(section, article, li, div), footer"));

/**
 * Block being read right now. Both languages have the same blocks in the same order
 * but with different heights, so storing pixels would not work.
 */
export function readPlace(): Place | null {
  if (window.scrollY < 40) return null;
  const eye = window.innerHeight * EYE;
  let place: Place | null = null;
  blocks().forEach((block, index) => {
    const { top, height } = block.getBoundingClientRect();
    // The last one that contains the point is the innermost.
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
