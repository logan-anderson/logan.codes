export const HERO_WORDS = ["Coding", "Coffee", "Math", "AI", "UX"] as const;

/** Matches the settled GSAP cycle: ~0.2s per character, 1.2s hold. */
export const TYPE_MS = 200;
export const DELETE_MS = 200;
export const HOLD_MS = 1200;

export type HeroTypingStep = {
  text: string;
  /** How long this text stays on screen before the next step. */
  delay: number;
};

function deleteWord(steps: HeroTypingStep[], word: string) {
  for (let i = word.length - 1; i >= 0; i--) {
    steps.push({ text: word.slice(0, i), delay: DELETE_MS });
  }
}

function typeWord(steps: HeroTypingStep[], word: string) {
  for (let i = 1; i <= word.length; i++) {
    const done = i === word.length;
    steps.push({
      text: word.slice(0, i),
      delay: done ? HOLD_MS : TYPE_MS,
    });
  }
}

function assertWords(words: readonly string[]) {
  return words.length > 0 && words.every((word) => word.length > 0);
}

/**
 * Backspace steps for the word already on screen.
 * Played once. Not part of the loop: after the first word is cleared, the
 * cycle types every word from scratch, and repeating the intro would flash
 * a leftover suffix such as "Codin".
 */
export function heroTypingIntro(
  words: readonly string[] = HERO_WORDS
): HeroTypingStep[] {
  if (!assertWords(words)) return [];
  const steps: HeroTypingStep[] = [];
  deleteWord(steps, words[0]);
  return steps;
}

/**
 * Repeating typewriter cycle. Starts with the second word because the first
 * word is the initial paint, then types the first word again at the end so
 * the next repeat can begin on the second word with the line already empty.
 * Every value is a prefix of a word (or empty).
 */
export function heroTypingCycle(
  words: readonly string[] = HERO_WORDS
): HeroTypingStep[] {
  if (!assertWords(words)) return [];
  const steps: HeroTypingStep[] = [];
  for (const word of [...words.slice(1), words[0]]) {
    typeWord(steps, word);
    deleteWord(steps, word);
  }
  return steps;
}
