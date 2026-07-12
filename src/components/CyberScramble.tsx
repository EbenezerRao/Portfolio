'use client';

import { useEffect, useState, useRef } from 'react';

const CHARSET = '!@#$%^&*<>[]{}|~?/\\+=_-ABCDEFabcdef0123456789';

function randomChar(): string {
  return CHARSET[Math.floor(Math.random() * CHARSET.length)];
}

interface CyberScrambleProps {
  text: string;
  startDelay?: number;
  scrambleDuration?: number;
  resolveDuration?: number;
  className?: string;
  onComplete?: () => void;
}

export default function CyberScramble({
  text,
  startDelay = 300,
  scrambleDuration = 1500,
  resolveDuration = 600,
  className = '',
  onComplete,
}: CyberScrambleProps) {
  const chars = text.split('');

  const [displayChars, setDisplayChars] = useState<string[]>(() =>
    chars.map(() => randomChar())
  );
  const [resolvedFlags, setResolvedFlags] = useState<boolean[]>(
    () => new Array(chars.length).fill(false)
  );

  // Keep a mutable ref so interval callbacks can read current resolved state
  const resolvedRef = useRef<boolean[]>(new Array(chars.length).fill(false));

  useEffect(() => {
    let scrambleInterval: ReturnType<typeof setInterval>;
    let resolveInterval: ReturnType<typeof setInterval>;
    let startTimeout: ReturnType<typeof setTimeout>;
    let resolveStartTimeout: ReturnType<typeof setTimeout>;

    startTimeout = setTimeout(() => {
      // Phase 1 — scramble
      scrambleInterval = setInterval(() => {
        setDisplayChars(
          chars.map((c, i) =>
            resolvedRef.current[i] ? c : randomChar()
          )
        );
      }, 50);

      // Phase 2 — resolve after scrambleDuration
      resolveStartTimeout = setTimeout(() => {
        clearInterval(scrambleInterval);

        let charIndex = 0;
        const perChar = resolveDuration / chars.length;

        resolveInterval = setInterval(() => {
          if (charIndex >= chars.length) {
            clearInterval(resolveInterval);
            onComplete?.();
            return;
          }

          resolvedRef.current[charIndex] = true;
          const snapshot = [...resolvedRef.current];

          setResolvedFlags([...snapshot]);
          setDisplayChars(
            chars.map((c, i) => (snapshot[i] ? c : randomChar()))
          );

          charIndex++;
        }, perChar);
      }, scrambleDuration);
    }, startDelay);

    return () => {
      clearTimeout(startTimeout);
      clearTimeout(resolveStartTimeout);
      clearInterval(scrambleInterval);
      clearInterval(resolveInterval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <span className={className} aria-label={text}>
      {displayChars.map((char, i) => (
        <span
          key={i}
          className={
            resolvedFlags[i]
              ? 'text-slate-100 transition-colors duration-100'
              : 'text-purple-400/80'
          }
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}
