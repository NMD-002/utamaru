import type { DictEntry, Section } from "@/lib/types";

export const SONG = {
  title: "夜行列車",
  subtitle: "Night Train",
  artist: "Demo Artist",
  length: "3:12",
};

// Original sample lyrics for the demo.
export const SECTIONS: Section[] = [
  {
    name: "Verse 1",
    start: 0,
    duration: 24,
    lines: [
      {
        jp: "夜の駅に 風が吹いて",
        romaji: "Yoru no eki ni kaze ga fuite",
        en: "Wind blows through the night station",
        tokens: ["夜", "の", "駅", "に", "風", "が", "吹いて"],
      },
      {
        jp: "君の名前を 思い出した",
        romaji: "Kimi no namae o omoidashita",
        en: "And I remembered your name",
        tokens: ["君", "の", "名前", "を", "思い出した"],
      },
    ],
  },
  {
    name: "Chorus",
    start: 24,
    duration: 28,
    lines: [
      {
        jp: "光る街を 歩いていこう",
        romaji: "Hikaru machi o aruite ikou",
        en: "Let’s walk through the shining city",
        tokens: ["光る", "街", "を", "歩いていこう"],
      },
      {
        jp: "明日はきっと 晴れるから",
        romaji: "Ashita wa kitto hareru kara",
        en: "Because tomorrow will surely be clear",
        tokens: ["明日", "は", "きっと", "晴れる", "から"],
      },
    ],
  },
  {
    name: "Verse 2",
    start: 52,
    duration: 24,
    lines: [
      {
        jp: "ポケットの中 古い切符",
        romaji: "Poketto no naka furui kippu",
        en: "An old ticket in my pocket",
        tokens: ["ポケット", "の", "中", "古い", "切符"],
      },
      {
        jp: "まだ行き先は 決めてない",
        romaji: "Mada ikisaki wa kimetenai",
        en: "I haven’t decided where I’m going yet",
        tokens: ["まだ", "行き先", "は", "決めてない"],
      },
    ],
  },
  {
    name: "Bridge",
    start: 76,
    duration: 16,
    lines: [
      {
        jp: "ひとりでも ひとりじゃない",
        romaji: "Hitori demo hitori janai",
        en: "Even alone, I’m not alone",
        tokens: ["ひとりでも", "ひとりじゃない"],
      },
    ],
  },
];

// Hand-written for the demo. In production, fill this from a tokenizer + JMdict lookup.
export const DICT: Record<string, DictEntry> = {
  夜: { reading: "よる", pos: "noun", meaning: "night" },
  の: {
    reading: "no",
    pos: "particle",
    meaning: "Possessive, like ’s or “of”; links two nouns",
  },
  駅: { reading: "えき", pos: "noun", meaning: "station" },
  に: {
    reading: "ni",
    pos: "particle",
    meaning: "Marks a place or target: “at”, “to”",
  },
  風: { reading: "かぜ", pos: "noun", meaning: "wind" },
  が: {
    reading: "ga",
    pos: "particle",
    meaning: "Marks the subject of the sentence",
  },
  吹いて: {
    reading: "ふいて",
    pos: "verb",
    meaning: "て-form of 吹く, to blow; links to the next clause",
  },
  君: {
    reading: "きみ",
    pos: "pronoun",
    meaning: "“you” (casual, common in songs)",
  },
  名前: { reading: "なまえ", pos: "noun", meaning: "name" },
  を: { reading: "o", pos: "particle", meaning: "Marks the direct object" },
  思い出した: {
    reading: "おもいだした",
    pos: "verb",
    meaning: "Past tense of 思い出す, to remember",
  },
  光る: { reading: "ひかる", pos: "verb", meaning: "to shine, to glitter" },
  街: { reading: "まち", pos: "noun", meaning: "town, city streets" },
  歩いていこう: {
    reading: "あるいていこう",
    pos: "verb",
    meaning: "“Let’s keep walking” (歩く + いく, volitional form)",
  },
  明日: { reading: "あした", pos: "noun", meaning: "tomorrow" },
  は: { reading: "wa", pos: "particle", meaning: "Topic marker: “as for …”" },
  きっと: { reading: "きっと", pos: "adverb", meaning: "surely, definitely" },
  晴れる: { reading: "はれる", pos: "verb", meaning: "to clear up (weather)" },
  から: {
    reading: "kara",
    pos: "particle",
    meaning: "“because”, gives the reason",
  },
  ポケット: { reading: "ポケット", pos: "noun", meaning: "pocket" },
  中: { reading: "なか", pos: "noun", meaning: "inside, in" },
  古い: { reading: "ふるい", pos: "adjective", meaning: "old" },
  切符: { reading: "きっぷ", pos: "noun", meaning: "ticket" },
  まだ: { reading: "まだ", pos: "adverb", meaning: "still, not yet" },
  行き先: { reading: "ゆきさき", pos: "noun", meaning: "destination" },
  決めてない: {
    reading: "きめてない",
    pos: "verb",
    meaning: "Hasn’t decided; casual 決めていない",
  },
  ひとりでも: {
    reading: "ひとり + でも",
    pos: "phrase",
    meaning: "“Even if alone”: ひとり (alone) + でも (even)",
  },
  ひとりじゃない: {
    reading: "ひとりじゃない",
    pos: "phrase",
    meaning: "“Not alone”; casual form of ひとりではない",
  },
};
