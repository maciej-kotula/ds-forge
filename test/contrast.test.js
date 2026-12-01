// Kontrast WCAG par kolorów semantycznych, osobno dla każdego motywu i trybu.
// Próg 4,5:1 dla tekstu, 3:1 dla elementów interfejsu (obramowania, akcent, fokus) i tekstu pomocniczego.
import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { contrastRatio, hexToRgb, luminance } from "../src/contrast.js";

const TEXT = 4.5;
const UI = 3;
const PAIRS = [
  ["fg", "surface-page", TEXT], ["fg", "surface-card", TEXT], ["fg", "surface-sunken", TEXT],
  ["fg-muted", "surface-page", TEXT], ["fg-muted", "surface-card", TEXT], ["fg-muted", "surface-sunken", TEXT],
  ["brand-ink", "brand-soft", TEXT], ["on-brand", "brand", TEXT],
  ["brand", "surface-card", UI], ["border-strong", "surface-card", UI], ["fg-faint", "surface-card", UI],
  ["focus", "surface-page", UI], ["focus", "surface-card", UI],
  ["on-danger", "danger", TEXT], ["danger", "surface-card", UI], ["accent", "surface-card", UI],
];
// Znane luki, zgłoszone zamiast ukrywane. Test niżej pilnuje, że luka nadal istnieje (inaczej usuń wpis).
const KNOWN_GAPS = new Set(["trener light fg-faint surface-card"]);

const themes = readdirSync("tokens").filter((f) => f.endsWith(".json")).map((f) => f.replace(/\.json$/, ""));

describe.each(themes)("kontrast: %s", (theme) => {
  const colors = JSON.parse(readFileSync(`tokens/${theme}.json`, "utf8")).color;
  const get = (name, mode) => (mode === "dark" ? colors[name].$extensions.maciek.dark : colors[name].$value);

  for (const mode of ["light", "dark"]) {
    for (const [fg, bg, min] of PAIRS) {
      if (!colors[fg] || !colors[bg]) continue;
      const key = `${theme} ${mode} ${fg} ${bg}`;
      const ratio = contrastRatio(get(fg, mode), get(bg, mode));
      if (KNOWN_GAPS.has(key)) {
        it(`${mode}: ${fg} na ${bg} (znana luka)`, () => expect(ratio).toBeLessThan(min));
      } else {
        it(`${mode}: ${fg} na ${bg} >= ${min}`, () => expect(ratio).toBeGreaterThanOrEqual(min));
      }
    }
  }
});

describe("contrast.js", () => {
  it("czarny na białym to 21:1", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 5);
  });
  it("ten sam kolor to 1:1", () => {
    expect(contrastRatio("#777777", "#777777")).toBeCloseTo(1, 5);
  });
  it("luminancja białego to 1, czarnego 0", () => {
    expect(luminance("#ffffff")).toBeCloseTo(1, 5);
    expect(luminance("#000000")).toBe(0);
  });
  it("odrzuca zapis inny niż #rrggbb", () => {
    expect(() => hexToRgb("#fff")).toThrow();
    expect(() => hexToRgb("#ffffffb8")).toThrow();
  });
});
