import { pt } from "./pt";
import { en } from "./en";
import type { Dictionary, Lang } from "./types";

const dictionaries: Record<Lang, Dictionary> = { pt, en };

export const isLang = (value: string): value is Lang => value in dictionaries;

export const getDictionary = (lang: string): Dictionary =>
  dictionaries[isLang(lang) ? lang : "pt"];
