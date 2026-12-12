import { useEffect, useRef } from "react";
import {
  HERO_WORDS,
  HOLD_MS,
  heroTypingCycle,
  heroTypingIntro,
} from "~/utils/heroTyping";

/**
 * Typewriter for the hero. The first word is in the initial HTML so the first
 * paint matches the server. The cycle waits, then backspaces from the end —
 * it does not clear or rewrite the word on startup.
 */
export const HeroTyping: React.FC = () => {
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = textRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = HERO_WORDS[0];
      return;
    }

    const intro = heroTypingIntro();
    const cycle = heroTypingCycle();
    if (intro.length === 0 || cycle.length === 0) return;

    node.textContent = HERO_WORDS[0];
    let queue = intro;
    let index = 0;
    let timer = 0;
    let cancelled = false;

    const showNext = () => {
      if (cancelled) return;
      if (index >= queue.length) {
        queue = cycle;
        index = 0;
      }
      const step = queue[index];
      index += 1;
      node.textContent = step.text;
      timer = window.setTimeout(showNext, step.delay);
    };

    timer = window.setTimeout(showNext, HOLD_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <span className="whitespace-pre">
      <span ref={textRef}>{HERO_WORDS[0]}</span><span className="nb-caret" aria-hidden="true">_</span>
    </span>
  );
};
