"use client";

import { useEffect, useState } from "react";

const WORDS = ["businesses", "campuses", "students", "startups"];

// Hero line: "for <businesses | campuses | students | startups>"
// Timing purane site jaisi: 2s baad start, 90ms type, 45ms delete, 2.2s hold.
export default function TypingText() {
  const [text, setText] = useState(WORDS[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = WORDS[wordIndex];

      if (!deleting) {
        setText(current.substring(0, charIndex + 1));
        charIndex++;
        if (charIndex === current.length) {
          deleting = true;
          timer = setTimeout(tick, 2200);
          return;
        }
        timer = setTimeout(tick, 90);
      } else {
        setText(current.substring(0, charIndex - 1));
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % WORDS.length;
        }
        timer = setTimeout(tick, 45);
      }
    };

    timer = setTimeout(tick, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <span className="typing-text" aria-label="businesses, campuses, students, startups">
      {text}
    </span>
  );
}