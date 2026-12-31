/** Height of the screen, from 0 to 1, where the person is probably reading. */
const EYE = 0.35;

interface Place {
  /** Position of the heading among the headings of the page. */
  index: number;
  /** How much of the text under it has gone past the reading height, from 0 to 1. */
  ratio: number;
}

/** Where each section starts, in pixels from the top of the page, and where the last one ends. */
function sections(): number[] {
  const headings = Array.from(document.querySelectorAll<HTMLElement>("main :is(h1, h2)"));
  const tops = headings.map((heading) => heading.getBoundingClientRect().top + window.scrollY);
  return [...tops, document.documentElement.scrollHeight];
}

/**
 * Section being read right now. Both languages have the same sections in the same order but
 * with different heights, so storing pixels would not work.
 */
export function readPlace(): Place | null {
  if (window.scrollY < 40) return null;
  const eye = window.scrollY + window.innerHeight * EYE;
  const tops = sections();
  const index = tops.findLastIndex((top) => top <= eye);
  if (index < 0 || index === tops.length - 1) return null;
  return { index, ratio: (eye - tops[index]) / (tops[index + 1] - tops[index]) };
}

export function restorePlace({ index, ratio }: Place) {
  const tops = sections();
  if (index >= tops.length - 1) return;
  const y = tops[index] + (tops[index + 1] - tops[index]) * ratio;
  window.scrollTo({ top: y - window.innerHeight * EYE, behavior: "instant" });
}
