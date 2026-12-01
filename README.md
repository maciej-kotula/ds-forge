# ds-forge: mały design system

Tokeny projektowe w JSON (format DTCG) jako jedno źródło prawdy dla moich aplikacji. Z nich powstają wyjścia dla web (CSS dla Tailwind v4) i, w kolejnych fazach, dla iOS (Swift).

Stan: faza 1. Jest motyw `trener` (kolor w trybie jasnym i ciemnym oraz promień), generator CSS i testy wierności wobec aplikacji Trener skal. Plan i kryteria faz: [`docs/specs/maly-design-system-v0.md`](docs/specs/maly-design-system-v0.md).

## Komendy

- `npm run build`: generuje `dist/css/<motyw>.css` z `tokens/<motyw>.json`.
- `npm test -- --run`: testy (format CSS, poprawność tokenów, wierność wobec trenera).
- `npm run check:addresses`: odrzuca adresy IP sieci prywatnych i e-maile w plikach śledzonych przez git.
- `npm run check:dist`: buduje i sprawdza, że `dist/` zgadza się z tokenami.

## Użycie w aplikacji Next.js z Tailwind v4 (planowane, do sprawdzenia w fazie 2)

```css
@import "tailwindcss";
@import "@maciek/ds/css/trener.css";
```

Tryb ciemny działa jak dziś w aplikacjach: domyślnie motyw systemu, a `data-theme="light"` lub `"dark"` na `<html>` go wymusza.

## Podgląd Storybooka online

Storybook jest budowany i wystawiany na Vercelu (`vercel.json`), a dostęp chroni hasło sprawdzane po stronie serwera (`middleware.ts`). Hasło to zmienna środowiskowa `PREVIEW_PASSWORD` ustawiana w panelu projektu na Vercelu (Settings → Environment Variables), nigdy w repo. Bez niej podgląd jest zablokowany. Po zmianie hasła trzeba ponownie wdrożyć projekt. Lokalnie: `npm run storybook -w web`.

## Zasady

Wyniki w `dist/` są generowane i zatwierdzane, nie edytuje się ich ręcznie. Reguły pracy w repo: [`AGENTS.md`](AGENTS.md).

## Użycie w aplikacji (Next.js)

Repo jest publiczne (licencja MIT). Pakiet to korzeń repo, dostarcza źródła TypeScript, więc aplikacja je transpiluje.

1. `package.json` aplikacji: `"@maciek/ds": "git+https://github.com/maciej-kotula/ds-forge.git#v0.1.0"` (przypinaj tag). Nie są potrzebne tokeny ani własny Install Command: zwykłe `npm ci` działa lokalnie, na Vercelu i w GitHub Actions.
2. `next.config.ts`: `transpilePackages: ["@maciek/ds"]`.
3. Globalny CSS: `@import "tailwindcss";`, `@import "@maciek/ds/css/t3d.css";` i `@source "../node_modules/@maciek/ds/web/src";`, żeby Tailwind widział klasy komponentów.
4. Komponenty: `import { Button, Card } from "@maciek/ds"` (granica klienta). Funkcje bez hooków (`cn`, `buttonVariants`, `badgeVariants`) są w `@maciek/ds/utils` i działają też w komponentach serwerowych.
5. Fonty motywu (Unbounded, Hanken Grotesk, IBM Plex Mono) aplikacja ładuje sama (`next/font`); nazwy rodzin są w tokenach `font-*`.
