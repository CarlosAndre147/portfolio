import { pt } from "./pt";
import { en } from "./en";
import type { Dictionary } from "./types";

const dictionaries: Record<string, Dictionary> = {
  pt,
  en,
};

export const getDictionary = (lang: string): Dictionary => {
  return dictionaries[lang] || dictionaries["pt"];
};
