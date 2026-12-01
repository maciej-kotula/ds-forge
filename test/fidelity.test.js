// Dowód, że tokeny w JSON odtwarzają wartości z trenera (migawka fixtures/ z commita 35d9d7b).
// Kryterium fazy 1: system daje te same wartości co dziś globals.css w trenerze.
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const snapshot = readFileSync("fixtures/trener-globals.snapshot.css", "utf8");
const tokens = JSON.parse(readFileSync("tokens/trener.json", "utf8"));

const block = (text, startMarker) => {
  const start = text.indexOf(startMarker);
  const open = text.indexOf("{", start);
  let depth = 0;
  for (let i = open; i < text.length; i++) {
    if (text[i] === "{") depth++;
    if (text[i] === "}" && --depth === 0) return text.slice(open + 1, i);
  }
  throw new Error(`Brak bloku: ${startMarker}`);
};
const vars = (text) => Object.fromEntries([...text.matchAll(/(--[a-z-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));

const light = vars(block(snapshot, "@theme static"));
const dark = vars(block(block(snapshot, ":root {\n  @variant dark"), "@variant dark"));

const names = Object.keys(tokens.color).filter((k) => !k.startsWith("$"));

describe("wierność wobec trenera", () => {
  it.each(names)("%s: jasny", (name) => {
    expect(tokens.color[name].$value).toBe(light[`--color-${name}`]);
  });
  it.each(names)("%s: ciemny", (name) => {
    expect(tokens.color[name].$extensions.maciek.dark).toBe(dark[`--color-${name}`]);
  });
  it("promień", () => {
    const radius = snapshot.match(/--radius:\s*([^;]+);/)[1].trim();
    expect(`${tokens.radius.$value.value}${tokens.radius.$value.unit}`).toBe(radius);
  });
});
