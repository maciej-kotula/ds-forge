import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";

const HEX = /^#[0-9a-f]{6}([0-9a-f]{2})?$/i;
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;
// Nazwy, które musi mieć każdy motyw (wspólny kontrakt warstwy semantycznej).
const CORE_COLORS = [
  "surface-page", "surface-card", "surface-sunken", "fg", "fg-muted", "fg-faint",
  "border", "border-strong", "brand", "brand-soft", "brand-ink", "on-brand",
];
const files = readdirSync("tokens").filter((f) => f.endsWith(".json"));
const load = (f) => JSON.parse(readFileSync(`tokens/${f}`, "utf8"));

/** Spłaszcza drzewo DTCG do listy tokenów z odziedziczonym $type. */
function flatten(node, path = [], type) {
  const own = node.$type ?? type;
  if ("$value" in node) return [{ path, type: own, token: node }];
  return Object.entries(node)
    .filter(([k]) => !k.startsWith("$"))
    .flatMap(([k, v]) => flatten(v, [...path, k], own));
}

describe.each(files)("tokens/%s", (file) => {
  const tokens = flatten(load(file));
  const ofType = (t) => tokens.filter((x) => x.type === t);
  const dark = (x) => x.token.$extensions?.maciek?.dark;

  it("każdy segment nazwy to kebab-case", () => {
    for (const { path } of tokens) for (const seg of path) expect(seg).toMatch(KEBAB);
  });
  it("każdy token ma typ", () => {
    for (const { path, type } of tokens) expect(type, path.join(".")).toBeTruthy();
  });
  it("kolory: jasna i ciemna wartość w formacie #rrggbb lub #rrggbbaa", () => {
    for (const x of ofType("color")) {
      expect(x.token.$value, `${x.path} jasny`).toMatch(HEX);
      expect(dark(x), `${x.path} ciemny`).toMatch(HEX);
    }
  });
  it("cienie: każda warstwa ma kolor, a tryb ciemny ma własną definicję", () => {
    for (const x of ofType("shadow")) {
      const layers = (v) => (Array.isArray(v) ? v : [v]);
      expect(dark(x), `${x.path} ciemny`).toBeTruthy();
      for (const l of [...layers(x.token.$value), ...layers(dark(x))]) {
        expect(l.color).toMatch(HEX);
        for (const k of ["offsetX", "offsetY", "blur"]) expect(l[k].unit).toBe("px");
      }
    }
  });
  it("wymiary są w px", () => {
    for (const x of ofType("dimension")) expect(x.token.$value.unit, x.path.join(".")).toBe("px");
  });
  it("czasy są w ms, a krzywe mają cztery liczby, x w [0,1]", () => {
    for (const x of ofType("duration")) expect(x.token.$value.unit).toBe("ms");
    for (const x of ofType("cubicBezier")) {
      const v = x.token.$value;
      expect(v).toHaveLength(4);
      expect(v[0]).toBeGreaterThanOrEqual(0);
      expect(v[0]).toBeLessThanOrEqual(1);
      expect(v[2]).toBeGreaterThanOrEqual(0);
      expect(v[2]).toBeLessThanOrEqual(1);
    }
  });
  it("gradienty mają kąt, co najmniej dwa przystanki w kolejności i kolory hex (także w trybie ciemnym)", () => {
    for (const x of ofType("gradient")) {
      for (const v of [x.token.$value, dark(x)]) {
        expect(v, x.path.join(".")).toBeTruthy();
        expect(typeof v.angle).toBe("number");
        expect(v.stops.length).toBeGreaterThanOrEqual(2);
        const positions = v.stops.map((s) => s.position);
        expect(positions).toEqual([...positions].sort((a, b) => a - b));
        for (const s of v.stops) expect(s.color).toMatch(HEX);
      }
    }
  });
  it("ma wszystkie kolory kontraktu semantycznego", () => {
    const names = new Set(ofType("color").map((x) => x.path[1]));
    for (const n of CORE_COLORS) expect(names.has(n), n).toBe(true);
  });
});

// Motywy używane przez komponenty z web/ muszą mieć te same dodatkowe tokeny (promień kontrolek, cienie, gradient).
const COMPONENT_THEMES = ["glass", "t3d"];
const COMPONENT_TOKENS = [
  ["radius", "control"], ["radius", "control-lg"], ["radius", "sm"], ["radius", "md"], ["radius", "lg"], ["radius", "full"], ["radius", "xl"], ["font", "sans"], ["font", "display"], ["font", "mono"],
  ["shadow", "sm"], ["shadow", "md"], ["shadow", "lg"], ["shadow", "inset"], ["shadow", "glow"],
  ["blur", "surface"], ["blur", "overlay"], ["gradient", "accent"], ["gradient", "edge"], ["color", "warning"],
  ["color", "focus"], ["color", "overlay"],
];

describe.each(COMPONENT_THEMES)("kontrakt komponentów: %s", (theme) => {
  const paths = new Set(flatten(load(`${theme}.json`)).map((x) => x.path.join(".")));
  it.each(COMPONENT_TOKENS)("ma token %s.%s", (group, name) => {
    expect(paths.has(`${group}.${name}`)).toBe(true);
  });
});
