import React, { useEffect, useState } from 'react';

export default function TypewriterLoop({ phrases, typeMs = 58, wipeMs = 30, holdMs = 1550 }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [wiping, setWiping] = useState(false);

  useEffect(() => {
    const current = phrases[index % phrases.length];
    let timer;

    if (!wiping && text.length < current.length) {
      timer = setTimeout(() => setText(current.slice(0, text.length + 1)), typeMs);
    } else if (!wiping && text.length === current.length) {
      timer = setTimeout(() => setWiping(true), holdMs);
    } else if (wiping && text.length > 0) {
      timer = setTimeout(() => setText(text.slice(0, -1)), wipeMs);
    } else {
      setWiping(false);
      setIndex((i) => (i + 1) % phrases.length);
    }

    return () => clearTimeout(timer);
  }, [index, text, wiping, phrases, typeMs, wipeMs, holdMs]);

  return (
    <span className="kinetic-line">
      <span className="kinetic-gradient">{text}</span>
      <span className="kinetic-caret" aria-hidden="true" />
    </span>
  );
}