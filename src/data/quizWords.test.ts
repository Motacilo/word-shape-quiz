import { describe, expect, it } from "vitest";
import { QUIZ_WORD_ENTRIES, QUIZ_WORDS, WORD_GENRES, quizMeaning } from "./quizWords.ts";

const EARLIER_QUIZ_WORDS = [
  "apple",
  "book",
  "moon",
  "little",
  "dragon",
  "fish",
  "mountain",
  "eye",
  "school",
  "happy",
  "bridge",
  "puzzle",
  "leg",
];

describe("QUIZ_WORDS", () => {
  it("授業で出てきやすい500語で、これまでの授業語も含む", () => {
    expect(QUIZ_WORDS).toHaveLength(500);
    expect(new Set(QUIZ_WORDS).size).toBe(QUIZ_WORDS.length);
    expect(QUIZ_WORDS.every((word) => /^[a-z]{3,12}$/.test(word))).toBe(true);
    expect([...QUIZ_WORDS].sort()).toEqual([...QUIZ_WORDS]);
    for (const word of EARLIER_QUIZ_WORDS) {
      expect(QUIZ_WORDS).toContain(word);
    }
  });

  it("各語に意味とジャンルがある", () => {
    expect(QUIZ_WORD_ENTRIES).toHaveLength(QUIZ_WORDS.length);
    expect(QUIZ_WORD_ENTRIES.map((entry) => entry.word)).toEqual([...QUIZ_WORDS]);
    expect(QUIZ_WORD_ENTRIES.every((entry) => entry.meaning.length > 0)).toBe(true);
    expect(QUIZ_WORD_ENTRIES.every((entry) => (WORD_GENRES as readonly string[]).includes(entry.genre))).toBe(true);
    expect(quizMeaning("apple")).toBe("りんご");
    expect(QUIZ_WORD_ENTRIES.find((entry) => entry.word === "cat")?.genre).toBe("動物");
    expect(quizMeaning("unknown")).toBe("");
  });
});
