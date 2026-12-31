import type { Lang } from "../systems.ts";
import { en } from "./en.ts";
import { pt } from "./pt.ts";
import type { Dictionary } from "./types.ts";

export type { Dictionary };

export const dictionaries: Record<Lang, Dictionary> = { pt, en };

/** What is the same in both languages. */
export const person = {
  name: "Carlos André de Almeida",
  nameLines: ["Carlos André", "de Almeida"],
  shortName: "Carlos André",
  email: "carlosandrealmeida139@gmail.com",
  github: "https://github.com/CarlosAndre147",
  linkedin: "https://linkedin.com/in/carlosandre147",
  country: "BR",
  avatar: "/avatar.webp",
} as const;
