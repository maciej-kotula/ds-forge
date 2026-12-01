// Buduje dist/css/<motyw>.css z tokens/<motyw>.json przez Style Dictionary.
import StyleDictionary from "style-dictionary";
import { readdirSync } from "node:fs";
import { formatCss } from "../src/format-css.js";

StyleDictionary.registerFormat({
  name: "maciek/css-tailwind",
  format: ({ dictionary, options }) => formatCss(dictionary.allTokens, { source: options.source, scope: options.scope }),
});

const themes = readdirSync("tokens")
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.replace(/\.json$/, ""));

for (const theme of themes) {
  const sd = new StyleDictionary({
    source: [`tokens/${theme}.json`],
    log: { verbosity: "silent" },
    platforms: {
      css: {
        buildPath: "dist/css/",
        files: [
          { destination: `${theme}.css`, format: "maciek/css-tailwind", options: { source: `tokens/${theme}.json` } },
          { destination: `${theme}.scoped.css`, format: "maciek/css-tailwind", options: { source: `tokens/${theme}.json`, scope: theme } },
        ],
      },
    },
  });
  await sd.buildAllPlatforms();
  console.log(`OK: dist/css/${theme}.css, ${theme}.scoped.css`);
}
