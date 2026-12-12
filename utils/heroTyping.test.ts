import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  DELETE_MS,
  HERO_WORDS,
  HOLD_MS,
  TYPE_MS,
  heroTypingCycle,
  heroTypingIntro,
} from "./heroTyping.ts";

const forbidden = [
  "oding",
  "ding",
  "ing",
  "ng",
  "offee",
  "ffee",
  "fee",
  "ath",
  "th",
];

function assertPrefixes(steps: { text: string }[]) {
  for (const step of steps) {
    assert.equal(
      forbidden.includes(step.text),
      false,
      `unexpected fragment "${step.text}"`
    );
    const isPrefix =
      step.text === "" ||
      HERO_WORDS.some((word) => word.startsWith(step.text));
    assert.equal(isPrefix, true, step.text);
  }
}

describe("hero typing", () => {
  it("backspaces the opening word from the end, once", () => {
    const intro = heroTypingIntro();
    assert.deepEqual(
      intro.map((step) => step.text),
      ["Codin", "Codi", "Cod", "Co", "C", ""]
    );
    assert.equal(intro[0].delay, DELETE_MS);
  });

  it("never shows a left-truncated fragment", () => {
    assertPrefixes(heroTypingIntro());
    assertPrefixes(heroTypingCycle());
  });

  it("types each following word, then the opening word, and holds each", () => {
    const cycle = heroTypingCycle();
    const fullWords = cycle
      .filter((step) =>
        (HERO_WORDS as readonly string[]).includes(step.text)
      )
      .map((step) => step.text);
    assert.deepEqual(fullWords, ["Coffee", "Math", "AI", "UX", "Coding"]);

    for (const word of fullWords) {
      const held = cycle.find((step) => step.text === word);
      assert.ok(held);
      assert.equal(held.delay, HOLD_MS);
    }
  });

  it("types the next word from empty instead of resuming a partial word", () => {
    const cycle = heroTypingCycle();
    assert.equal(cycle[0].text, "C");
    assert.equal(cycle[1].text, "Co");
    assert.equal(cycle[2].text, "Cof");
    assert.equal(cycle[1].delay, TYPE_MS);

    const looped = [...cycle, ...cycle];
    const handoff = looped[cycle.length - 1].text;
    assert.equal(handoff, "");
    assert.equal(looped[cycle.length].text, "C");
  });
});
