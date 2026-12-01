// Hasło do podglądu Storybooka na Vercelu (Routing Middleware, sprawdzane po stronie serwera).
// Hasło to zmienna środowiskowa PREVIEW_PASSWORD ustawiana w panelu Vercela, nigdy w repo.
// Bez tej zmiennej podgląd jest zablokowany (503), więc pomyłka w konfiguracji nie otwiera strony.
import { next } from "@vercel/functions";

// Wartości nagłówków HTTP muszą być ASCII; polskie znaki są tylko w treści odpowiedzi.
const NO_STORE = { "Cache-Control": "private, no-store" };
const TEXT = { "Content-Type": "text/plain; charset=utf-8" };

async function sha256(value: string): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)));
}

/** Porównanie w stałym czasie (przez skróty o równej długości), żeby nie zdradzać hasła czasem odpowiedzi. */
async function sameSecret(given: string, expected: string): Promise<boolean> {
  const [a, b] = await Promise.all([sha256(given), sha256(expected)]);
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= (a[i] ?? 0) ^ (b[i] ?? 0);
  return diff === 0;
}

/** Hasło z nagłówka Basic (login ignorowany). Bajty to UTF-8 (przeglądarki tak kodują, a realm to deklaruje), więc polskie znaki działają. */
function passwordFrom(request: Request): string {
  const [scheme, encoded] = (request.headers.get("authorization") ?? "").split(" ");
  if (scheme?.toLowerCase() !== "basic" || !encoded) return "";
  try {
    const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
    const decoded = new TextDecoder().decode(bytes);
    const colon = decoded.indexOf(":");
    return colon < 0 ? "" : decoded.slice(colon + 1);
  } catch {
    return "";
  }
}

export default async function middleware(request: Request) {
  // trim: spacja lub nowa linia wklejona na końcu wartości w panelu nie może zablokować logowania.
  const expected = process.env.PREVIEW_PASSWORD?.trim();
  if (!expected) {
    return new Response("Podgląd zablokowany: brak ustawionego hasła.", { status: 503, headers: { ...NO_STORE, ...TEXT } });
  }
  if (await sameSecret(passwordFrom(request), expected)) {
    return next({ headers: { ...NO_STORE, "X-Robots-Tag": "noindex, nofollow" } });
  }
  return new Response("Wymagane hasło.", {
    status: 401,
    headers: { ...NO_STORE, ...TEXT, "WWW-Authenticate": 'Basic realm="ds-forge preview", charset="UTF-8"' },
  });
}
