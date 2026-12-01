// Odrzuca w plikach śledzonych przez git: adresy IPv4 sieci prywatnych (192.168.x.x, 10.x.x.x, 172.16-31.x.x) i adresy e-mail.
// Reguła projektu: w repo nie ma adresów prywatnych usług ani danych osobowych. E-maile typu noreply@ są dozwolone. Maski z gwiazdką (np. `192.168.1.*`) nie są adresem i przechodzą.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const OCTET = "(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)";
const PRIVATE = new RegExp(
  `(?<![\\d.])(?:192\\.168|10\\.${OCTET}|172\\.(?:1[6-9]|2\\d|3[01]))\\.${OCTET}\\.${OCTET}(?!\\d)`,
);
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;
const ALLOWED_EMAIL = /^(?:noreply|no-reply)@/i;
const SKIP = /(^|\/)(package-lock\.json|.*\.(png|jpe?g|webp|avif|ico|woff2?|pdf))$/i;
const SELF = "scripts/check-no-private-addresses.mjs";

const tracked = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" }).split("\0").filter(Boolean);

const hits = [];
for (const file of tracked) {
  if (file === SELF || SKIP.test(file)) continue;
  let text;
  try {
    text = readFileSync(file, "utf8");
  } catch {
    continue;
  }
  text.split("\n").forEach((line, i) => {
    if (PRIVATE.test(line)) hits.push(`${file}:${i + 1} (adres IP)`);
    for (const m of line.match(EMAIL) ?? []) if (!ALLOWED_EMAIL.test(m)) hits.push(`${file}:${i + 1} (e-mail)`);
  });
}

if (hits.length) {
  console.error("Dane prywatne w repo (reguła: bez adresów prywatnych usług i danych osobowych):\n" + hits.join("\n"));
  process.exit(1);
}
console.log(`OK: brak adresów IP i e-maili w ${tracked.length} plikach.`);
