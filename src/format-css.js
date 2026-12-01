// Czysta funkcja: lista tokenów (kształt Style Dictionary) -> tekst CSS dla Tailwind v4.
// Tokeny z przestrzeni nazw Tailwinda trafiają do @theme static (dają klasy typu rounded-lg, shadow-md),
// reszta do :root. Ciemne wartości ($extensions.maciek.dark) trafiają do dwóch selektorów zgodnych
// z przełącznikiem w aplikacjach: systemowy (prefers-color-scheme, chyba że wymuszono jasny)
// i wymuszony przez data-theme="dark". Czasy animacji zerują się przy prefers-reduced-motion.

/** Przestrzenie nazw Tailwinda v4, które mają trafić do @theme. */
const THEME_NAMESPACES = ["color", "shadow", "blur", "font", "ease"];

/** @param {{ value: number, unit: string } | string} value */
export function dimensionToCss(value) {
  if (typeof value === "string") return value;
  return `${value.value}${value.unit}`;
}

/** @param {{ path: string[] }} token */
export function cssName(token) {
  return `--${token.path.join("-")}`;
}

/** @param {Array<{ color: string, offsetX: object, offsetY: object, blur: object, spread?: object, inset?: boolean }>|object} value */
function shadowToCss(value) {
  const layers = Array.isArray(value) ? value : [value];
  return layers
    .map((l) =>
      [
        l.inset ? "inset" : null,
        dimensionToCss(l.offsetX),
        dimensionToCss(l.offsetY),
        dimensionToCss(l.blur),
        dimensionToCss(l.spread ?? { value: 0, unit: "px" }),
        l.color,
      ]
        .filter(Boolean)
        .join(" "),
    )
    .join(", ");
}

/** Gradient liniowy: { angle: stopnie, stops: [{ color, position 0..1 }] } (rozszerzenie DTCG o kąt). */
function gradientToCss(value) {
  const stops = value.stops.map((s) => `${s.color} ${Math.round(s.position * 10000) / 100}%`).join(", ");
  return `linear-gradient(${value.angle}deg, ${stops})`;
}

/** Nazwy z odstępem w cudzysłowie, rodziny ogólne i nazwy systemowe bez. */
function fontFamilyToCss(value) {
  return (Array.isArray(value) ? value : [value]).map((f) => (/\s/.test(f) ? `"${f}"` : f)).join(", ");
}

/**
 * Zamienia wartość tokenu (jasną lub ciemną) na tekst CSS według typu DTCG.
 * @param {string | undefined} type
 * @param {unknown} value
 */
export function valueToCss(type, value) {
  switch (type) {
    case "dimension":
    case "duration":
      return dimensionToCss(value);
    case "shadow":
      return shadowToCss(value);
    case "cubicBezier":
      return `cubic-bezier(${value.join(", ")})`;
    case "fontFamily":
      return fontFamilyToCss(value);
    case "gradient":
      return gradientToCss(value);
    default:
      return String(value);
  }
}

/** @param {{ path: string[] }} token */
function inTheme(token) {
  return THEME_NAMESPACES.includes(token.path[0]) || (token.path[0] === "radius" && token.path.length > 1);
}

/** @param {{ $extensions?: { maciek?: { dark?: unknown } } }} token */
const darkOf = (token) => token.$extensions?.maciek?.dark;

/**
 * @param {Array<{ path: string[], $type?: string, $value: unknown, $extensions?: { maciek?: { dark?: unknown } } }>} tokens
 * @param {{ source: string, scope?: string }} options scope: nazwa motywu; gdy podana, wszystko trafia do bloków
 *   zawężonych do `:root[data-ds-theme="<scope>"]` (podgląd kilku motywów naraz, np. w Storybooku), bez @theme.
 */
export function formatCss(tokens, { source, scope }) {
  if (scope) return formatScoped(tokens, { source, scope });
  const themed = tokens.filter(inTheme);
  const plain = tokens.filter((t) => !inTheme(t));
  const dark = tokens.filter((t) => darkOf(t) !== undefined);
  const durations = tokens.filter((t) => t.$type === "duration");

  const decl = (t, value) => `${cssName(t)}: ${valueToCss(t.$type, value)};`;
  const lines = [`/* Wygenerowane z ${source}. Nie edytuj ręcznie: npm run build. */`, ""];

  lines.push("@theme static {");
  for (const t of themed) lines.push(`  ${decl(t, t.$value)}`);
  lines.push("}", "");

  if (plain.length) {
    lines.push(":root {");
    for (const t of plain) lines.push(`  ${decl(t, t.$value)}`);
    lines.push("}", "");
  }

  if (dark.length) {
    const body = dark.map((t) => `    ${decl(t, darkOf(t))}`).join("\n");
    lines.push(
      "@media (prefers-color-scheme: dark) {",
      '  :root:not([data-theme="light"]) {',
      body,
      "  }",
      "}",
      "",
      ':root[data-theme="dark"] {',
      body.replace(/^ {2}/gm, ""),
      "}",
      "",
    );
  }

  if (durations.length) {
    lines.push("@media (prefers-reduced-motion: reduce) {", "  :root {");
    for (const t of durations) lines.push(`    ${cssName(t)}: 0ms;`);
    lines.push("  }", "}", "");
  }
  return lines.join("\n");
}

/**
 * Wariant zawężony: te same wartości co formatCss, ale pod selektorem motywu, żeby dało się przełączać motywy w jednej
 * stronie. Selektory mają wyższą specyficzność niż bazowy motyw załadowany przez @theme (tryb jasny, systemowy ciemny
 * i wymuszony ciemny), a blok reduced-motion stoi na końcu, więc wygrywa kolejnością.
 * @param {Array<{ path: string[], $type?: string, $value: unknown, $extensions?: { maciek?: { dark?: unknown } } }>} tokens
 * @param {{ source: string, scope: string }} options
 */
function formatScoped(tokens, { source, scope }) {
  const root = `:root[data-ds-theme="${scope}"]`;
  const dark = tokens.filter((t) => darkOf(t) !== undefined);
  const durations = tokens.filter((t) => t.$type === "duration");
  const decl = (t, value) => `${cssName(t)}: ${valueToCss(t.$type, value)};`;
  const lines = [`/* Wygenerowane z ${source} (wariant zawężony do motywu ${scope}). Nie edytuj ręcznie: npm run build. */`, ""];

  lines.push(`${root} {`);
  for (const t of tokens) lines.push(`  ${decl(t, t.$value)}`);
  lines.push("}", "");

  if (dark.length) {
    const body = dark.map((t) => `    ${decl(t, darkOf(t))}`).join("\n");
    lines.push(
      "@media (prefers-color-scheme: dark) {",
      `  ${root}:not([data-theme="light"]) {`,
      body,
      "  }",
      "}",
      "",
      `${root}[data-theme="dark"] {`,
      body.replace(/^ {2}/gm, ""),
      "}",
      "",
    );
  }

  if (durations.length) {
    lines.push("@media (prefers-reduced-motion: reduce) {", `  ${root} {`);
    for (const t of durations) lines.push(`    ${cssName(t)}: 0ms;`);
    lines.push("  }", "}", "");
  }
  return lines.join("\n");
}
