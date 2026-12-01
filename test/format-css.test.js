import { describe, expect, it } from "vitest";
import { cssName, dimensionToCss, formatCss, valueToCss } from "../src/format-css.js";

const color = (name, light, dark) => ({
  path: ["color", name],
  $type: "color",
  $value: light,
  $extensions: dark ? { maciek: { dark } } : undefined,
});

describe("dimensionToCss", () => {
  it("składa wartość z jednostką", () => {
    expect(dimensionToCss({ value: 14, unit: "px" })).toBe("14px");
  });
  it("przepuszcza zapis tekstowy", () => {
    expect(dimensionToCss("0.25rem")).toBe("0.25rem");
  });
});

describe("cssName", () => {
  it("łączy ścieżkę myślnikami", () => {
    expect(cssName({ path: ["color", "surface-page"] })).toBe("--color-surface-page");
    expect(cssName({ path: ["radius"] })).toBe("--radius");
  });
});

describe("formatCss", () => {
  const css = formatCss(
    [color("fg", "#111111", "#eeeeee"), color("brand", "#d97a22"), { path: ["radius"], $type: "dimension", $value: { value: 14, unit: "px" } }],
    { source: "tokens/x.json" },
  );

  it("jasny tryb idzie do @theme static", () => {
    expect(css).toContain("@theme static {\n  --color-fg: #111111;\n  --color-brand: #d97a22;\n}");
  });
  it("ciemny tryb dostaje oba selektory: systemowy i wymuszony", () => {
    expect(css).toContain('@media (prefers-color-scheme: dark) {\n  :root:not([data-theme="light"]) {\n    --color-fg: #eeeeee;');
    expect(css).toContain(':root[data-theme="dark"] {\n  --color-fg: #eeeeee;');
  });
  it("token bez ciemnej wartości nie trafia do bloków ciemnych", () => {
    const dark = css.slice(css.indexOf("@media"));
    expect(dark).not.toContain("--color-brand");
  });
  it("wymiar trafia do :root", () => {
    expect(css).toContain(":root {\n  --radius: 14px;\n}");
  });
  it("wskazuje plik źródłowy", () => {
    expect(css.startsWith("/* Wygenerowane z tokens/x.json.")).toBe(true);
  });
});

describe("valueToCss", () => {
  const px = (value) => ({ value, unit: "px" });
  it("cień wielowarstwowy składa warstwy po przecinku, spread domyślnie 0", () => {
    const css = valueToCss("shadow", [
      { color: "#00000010", offsetX: px(0), offsetY: px(1), blur: px(2), spread: px(0) },
      { color: "#00000020", offsetX: px(0), offsetY: px(4), blur: px(8) },
    ]);
    expect(css).toBe("0px 1px 2px 0px #00000010, 0px 4px 8px 0px #00000020");
  });
  it("cień wewnętrzny dostaje słowo inset", () => {
    expect(valueToCss("shadow", { color: "#000000", offsetX: px(0), offsetY: px(1), blur: px(0), inset: true })).toBe(
      "inset 0px 1px 0px 0px #000000",
    );
  });
  it("krzywa to cubic-bezier", () => {
    expect(valueToCss("cubicBezier", [0.32, 0.72, 0, 1])).toBe("cubic-bezier(0.32, 0.72, 0, 1)");
  });
  it("czas to liczba z jednostką", () => {
    expect(valueToCss("duration", { value: 200, unit: "ms" })).toBe("200ms");
  });
  it("kroje z odstępem dostają cudzysłów, pozostałe nie", () => {
    expect(valueToCss("fontFamily", ["-apple-system", "SF Pro Text", "sans-serif"])).toBe(
      '-apple-system, "SF Pro Text", sans-serif',
    );
  });
  it("liczba zostaje liczbą", () => {
    expect(valueToCss("number", 400)).toBe("400");
  });
});

describe("formatCss: przestrzenie nazw i ruch", () => {
  const px = (value) => ({ value, unit: "px" });
  const tokens = [
    { path: ["radius", "md"], $type: "dimension", $value: px(12) },
    { path: ["shadow", "sm"], $type: "shadow", $value: { color: "#00000010", offsetX: px(0), offsetY: px(1), blur: px(2) }, $extensions: { maciek: { dark: { color: "#00000080", offsetX: px(0), offsetY: px(1), blur: px(2) } } } },
    { path: ["duration", "base"], $type: "duration", $value: { value: 200, unit: "ms" } },
    { path: ["spring", "stiffness"], $type: "number", $value: 400 },
  ];
  const css = formatCss(tokens, { source: "tokens/g.json" });

  it("promień ze skali i cień trafiają do @theme, czas i sprężyna do :root", () => {
    expect(css).toContain("@theme static {\n  --radius-md: 12px;\n  --shadow-sm: 0px 1px 2px 0px #00000010;\n}");
    expect(css).toContain(":root {\n  --duration-base: 200ms;\n  --spring-stiffness: 400;\n}");
  });
  it("ciemna wartość tokenu innego niż kolor też trafia do bloków ciemnych", () => {
    expect(css).toContain(':root[data-theme="dark"] {\n  --shadow-sm: 0px 1px 2px 0px #00000080;\n}');
  });
  it("prefers-reduced-motion zeruje czasy, ale nie sprężyny", () => {
    const rm = css.slice(css.indexOf("@media (prefers-reduced-motion: reduce)"));
    expect(rm).toContain("--duration-base: 0ms;");
    expect(rm).not.toContain("--spring");
  });
  it("motyw bez czasów nie dostaje bloku reduced-motion", () => {
    expect(formatCss([{ path: ["radius"], $type: "dimension", $value: px(14) }], { source: "x" })).not.toContain("reduced-motion");
  });
  it("pojedynczy token radius (legacy trenera) zostaje w :root", () => {
    expect(formatCss([{ path: ["radius"], $type: "dimension", $value: px(14) }], { source: "x" })).toContain(":root {\n  --radius: 14px;");
  });
});

describe("valueToCss: gradient", () => {
  it("składa gradient liniowy z kątem i pozycjami w procentach", () => {
    const css = valueToCss("gradient", { angle: 135, stops: [{ color: "#5aa2ff", position: 0 }, { color: "#a66bff", position: 1 }] });
    expect(css).toBe("linear-gradient(135deg, #5aa2ff 0%, #a66bff 100%)");
  });
  it("zachowuje pozycje pośrednie", () => {
    expect(valueToCss("gradient", { angle: 90, stops: [{ color: "#000000", position: 0.25 }, { color: "#ffffff", position: 0.75 }] })).toBe(
      "linear-gradient(90deg, #000000 25%, #ffffff 75%)",
    );
  });
  it("gradient trafia do :root, nie do @theme", () => {
    const css = formatCss(
      [{ path: ["gradient", "accent"], $type: "gradient", $value: { angle: 135, stops: [{ color: "#111111", position: 0 }, { color: "#222222", position: 1 }] } }],
      { source: "tokens/x.json" },
    );
    expect(css).toContain(":root {\n  --gradient-accent: linear-gradient(135deg, #111111 0%, #222222 100%);\n}");
  });
});

describe("formatCss z zakresem (motyw zawężony)", () => {
  const px = (value) => ({ value, unit: "px" });
  const tokens = [
    color("fg", "#111111", "#eeeeee"),
    color("brand", "#d97a22"),
    { path: ["radius", "md"], $type: "dimension", $value: px(14) },
    { path: ["duration", "fast"], $type: "duration", $value: { value: 120, unit: "ms" } },
  ];
  const css = formatCss(tokens, { source: "tokens/x.json", scope: "x" });

  it("nie używa @theme, wszystko jest pod selektorem motywu", () => {
    expect(css).not.toContain("@theme");
    expect(css).toContain(':root[data-ds-theme="x"] {\n  --color-fg: #111111;\n  --color-brand: #d97a22;\n  --radius-md: 14px;\n  --duration-fast: 120ms;\n}');
  });
  it("ciemny tryb: systemowy i wymuszony, z selektorem motywu", () => {
    expect(css).toContain('@media (prefers-color-scheme: dark) {\n  :root[data-ds-theme="x"]:not([data-theme="light"]) {\n    --color-fg: #eeeeee;');
    expect(css).toContain(':root[data-ds-theme="x"][data-theme="dark"] {\n  --color-fg: #eeeeee;');
  });
  it("reduced motion zeruje czasy w zakresie motywu i stoi na końcu", () => {
    expect(css).toContain('@media (prefers-reduced-motion: reduce) {\n  :root[data-ds-theme="x"] {\n    --duration-fast: 0ms;');
    expect(css.trimEnd().endsWith("}")).toBe(true);
    expect(css.lastIndexOf("prefers-reduced-motion")).toBeGreaterThan(css.lastIndexOf("prefers-color-scheme"));
  });
  it("bez zakresu wynik się nie zmienia (brak data-ds-theme)", () => {
    expect(formatCss(tokens, { source: "tokens/x.json" })).not.toContain("data-ds-theme");
  });
});
