// Reguły dla kodu komponentów sprawdzane statycznie: tokeny zamiast sztywnych kolorów i ruch z opcją reduced-motion.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const files = (readdirSync("src", { recursive: true }) as string[])
  .filter((f) => /\.(ts|tsx)$/.test(f) && !/\.(test|stories)\.(ts|tsx)$/.test(f))
  .map((f) => ({ name: f, text: readFileSync(join("src", f), "utf8") }));

const HARD_COLORS = [
  /#[0-9a-f]{3,8}\b/i,
  /\b(?:rgb|rgba|hsl|hsla|oklch)\(/i,
  /\b(?:bg|text|border|ring|outline|fill|stroke|from|to|via|shadow|decoration|accent)-(?:white|black|slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)\b/,
];
const MOTION = /\banimate-|\bactive:scale-|\btransition-transform\b/;

describe("reguły kodu komponentów", () => {
  it("znajduje pliki do sprawdzenia", () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it.each(files)("$name: bez sztywnych kolorów", ({ text }) => {
    for (const re of HARD_COLORS) expect(text).not.toMatch(re);
  });

  it.each(files)("$name: animacje mają odpowiednik motion-reduce", ({ text }) => {
    if (MOTION.test(text)) expect(text).toContain("motion-reduce:");
  });
});
