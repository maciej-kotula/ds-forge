import { describe, expect, it } from "vitest";
import { buildTransitions, DEFAULT_MOTION_TOKENS, parseCubicBezier, parseDuration, readMotionTokens } from "./motion";

const style = (vars: Record<string, string>) => ({ getPropertyValue: (name: string) => vars[name] ?? "" });

describe("parseDuration", () => {
  it("ms i s na sekundy", () => {
    expect(parseDuration("120ms")).toBeCloseTo(0.12);
    expect(parseDuration(" 0.2s ")).toBeCloseTo(0.2);
    expect(parseDuration("0ms")).toBe(0);
  });
  it("niepoprawna wartość daje undefined", () => {
    expect(parseDuration("")).toBeUndefined();
    expect(parseDuration("szybko")).toBeUndefined();
    expect(parseDuration("200")).toBeUndefined();
  });
});

describe("parseCubicBezier", () => {
  it("czyta cztery liczby", () => {
    expect(parseCubicBezier("cubic-bezier(0.32, 0.72, 0, 1)")).toEqual([0.32, 0.72, 0, 1]);
  });
  it("niepoprawna wartość daje undefined", () => {
    expect(parseCubicBezier("ease")).toBeUndefined();
    expect(parseCubicBezier("cubic-bezier(1, 2, 3)")).toBeUndefined();
    expect(parseCubicBezier("cubic-bezier(a, b, c, d)")).toBeUndefined();
  });
});

describe("readMotionTokens", () => {
  it("czyta tokeny ze stylu", () => {
    const t = readMotionTokens(
      style({
        "--duration-fast": "100ms",
        "--duration-base": "250ms",
        "--duration-slow": "0.5s",
        "--ease-standard": "cubic-bezier(0, 0, 1, 1)",
        "--spring-stiffness": "300",
        "--spring-damping": "20",
        "--spring-mass": "2",
      }),
    );
    expect(t.duration.fast).toBeCloseTo(0.1);
    expect(t.duration.base).toBeCloseTo(0.25);
    expect(t.duration.slow).toBeCloseTo(0.5);
    expect(t.ease).toEqual([0, 0, 1, 1]);
    expect(t.spring).toEqual({ stiffness: 300, damping: 20, mass: 2 });
  });
  it("brakujące tokeny zastępuje wartościami awaryjnymi", () => {
    expect(readMotionTokens(style({}))).toEqual(DEFAULT_MOTION_TOKENS);
  });
  it("wartość 0ms (reduced motion) zostaje zerem, nie wartością awaryjną", () => {
    expect(readMotionTokens(style({ "--duration-base": "0ms" })).duration.base).toBe(0);
  });
});

describe("buildTransitions", () => {
  it("normalnie: sprężyna z tokenów i czasy z krzywą", () => {
    const t = buildTransitions(DEFAULT_MOTION_TOKENS, false);
    expect(t.spring).toMatchObject({ type: "spring", stiffness: 400, damping: 30, mass: 1 });
    expect(t.base).toEqual({ duration: 0.2, ease: [0.32, 0.72, 0, 1] });
  });
  it("reduced motion: wszystkie przejścia mają czas 0", () => {
    const t = buildTransitions(DEFAULT_MOTION_TOKENS, true);
    for (const key of ["spring", "fast", "base", "slow"] as const) expect(t[key]).toEqual({ duration: 0 });
  });
});
