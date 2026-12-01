import { useReducedMotion, type Transition } from "motion/react";
import { useMemo } from "react";

// Presety ruchu czytają tokeny motywu (--duration-*, --ease-standard, --spring-*) z CSS,
// więc zmiana motywu zmienia ruch bez zmian w komponentach. Czyste funkcje są testowane osobno.

export interface MotionTokens {
  duration: { fast: number; base: number; slow: number }; // sekundy
  ease: [number, number, number, number];
  spring: { stiffness: number; damping: number; mass: number };
}

export interface MotionTransitions {
  spring: Transition;
  fast: Transition;
  base: Transition;
  slow: Transition;
}

/** Wartości awaryjne, gdy motyw nie definiuje ruchu albo kod działa bez DOM (SSR, jsdom). */
export const DEFAULT_MOTION_TOKENS: MotionTokens = {
  duration: { fast: 0.12, base: 0.2, slow: 0.36 },
  ease: [0.32, 0.72, 0, 1],
  spring: { stiffness: 400, damping: 30, mass: 1 },
};

/** "120ms" lub "0.2s" na sekundy; wartość niepoprawna daje undefined. */
export function parseDuration(value: string): number | undefined {
  const m = /^\s*(-?\d*\.?\d+)\s*(ms|s)\s*$/.exec(value);
  if (!m) return undefined;
  const n = Number(m[1]);
  return m[2] === "ms" ? n / 1000 : n;
}

/** "cubic-bezier(0.32, 0.72, 0, 1)" na czwórkę liczb; wartość niepoprawna daje undefined. */
export function parseCubicBezier(value: string): [number, number, number, number] | undefined {
  const m = /^\s*cubic-bezier\(([^)]*)\)\s*$/.exec(value);
  if (!m) return undefined;
  const nums = (m[1] ?? "").split(",").map((s) => Number(s.trim()));
  if (nums.length !== 4 || nums.some((n) => Number.isNaN(n))) return undefined;
  return nums as [number, number, number, number];
}

const num = (value: string, fallback: number) => {
  const n = Number(value.trim());
  return value.trim() !== "" && !Number.isNaN(n) ? n : fallback;
};

/** Czyta tokeny ruchu ze stylu obliczonego (np. getComputedStyle(document.documentElement)). */
export function readMotionTokens(style: Pick<CSSStyleDeclaration, "getPropertyValue">): MotionTokens {
  const d = DEFAULT_MOTION_TOKENS;
  const get = (name: string) => style.getPropertyValue(name);
  return {
    duration: {
      fast: parseDuration(get("--duration-fast")) ?? d.duration.fast,
      base: parseDuration(get("--duration-base")) ?? d.duration.base,
      slow: parseDuration(get("--duration-slow")) ?? d.duration.slow,
    },
    ease: parseCubicBezier(get("--ease-standard")) ?? d.ease,
    spring: {
      stiffness: num(get("--spring-stiffness"), d.spring.stiffness),
      damping: num(get("--spring-damping"), d.spring.damping),
      mass: num(get("--spring-mass"), d.spring.mass),
    },
  };
}

/** Składa przejścia dla Motion. Przy reduced motion wszystkie mają czas 0 (sprężyny nie da się wyłączyć w CSS). */
export function buildTransitions(tokens: MotionTokens, reduced: boolean): MotionTransitions {
  if (reduced) {
    const none: Transition = { duration: 0 };
    return { spring: none, fast: none, base: none, slow: none };
  }
  const timed = (duration: number): Transition => ({ duration, ease: tokens.ease });
  return {
    spring: { type: "spring", ...tokens.spring },
    fast: timed(tokens.duration.fast),
    base: timed(tokens.duration.base),
    slow: timed(tokens.duration.slow),
  };
}

/** Przejścia zgodne z motywem i preferencją użytkownika. */
export function useMotion(): MotionTransitions {
  const reduced = Boolean(useReducedMotion());
  const tokens = useMemo(
    () => (typeof document === "undefined" ? DEFAULT_MOTION_TOKENS : readMotionTokens(getComputedStyle(document.documentElement))),
    [],
  );
  return useMemo(() => buildTransitions(tokens, reduced), [tokens, reduced]);
}
