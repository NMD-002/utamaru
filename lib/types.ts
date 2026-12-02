export type Line = { jp: string; romaji: string; en: string; tokens: string[] };
export type Section = {
  name: string;
  start: number;
  duration: number;
  lines: Line[];
};
export type DictEntry = { reading: string; pos: string; meaning: string };
