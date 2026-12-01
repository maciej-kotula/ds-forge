# ds-forge: mały design system

Tokeny projektowe w JSON (DTCG) i ich wyjścia dla web (CSS, Tailwind v4) oraz, później, iOS (Swift). Projekt solo, hobby i portfolio. Używają go: Trener skal, Rig Explorer i, docelowo, aplikacja siłowni na iOS.

Zasada nadrzędna: źródłem prawdy są pliki w `tokens/`. Wszystko w `dist/` jest generowane i nie jest edytowane ręcznie.

## Stack i komendy
Node 22, Style Dictionary, Vitest. Czysty ESM JavaScript (bez TypeScript i ESLint w fazie 1, patrz `docs/DECISIONS.md`).

- `npm run build`, `npm test -- --run`, `npm run check:addresses`, `npm run check:dist`: obowiązkowe po każdym zadaniu.

## Architektura
- `tokens/`: źródło (`<motyw>.json`, format DTCG). Tryb ciemny w `$extensions.maciek.dark`.
- `src/`: czyste funkcje bez I/O (np. formatowanie CSS), każda z testem w `test/`.
- `scripts/`: budowanie i kontrole.
- `dist/`: wynik, zatwierdzany do repo.
- `fixtures/`: migawki z aplikacji używane w testach wierności (z opisem commita źródłowego).

## Konwencje
- Warstwy tokenów: prymitywy, semantyczne, komponentowe (system); domenowe zostają w aplikacjach.
- Nazwy w kebab-case. Zmiana nazwy lub usunięcie tokenu jest zmianą łamiącą i wymaga wpisu w `docs/DECISIONS.md`.
- Nie wpisuj kolorów na sztywno poza `tokens/`.

## Zasady
- Decyzje techniczne podejmuj sam i zapisuj krótko. Pytaj tylko o produkt (A/B/C z rekomendacją).
- Konta: tylko prywatne, GitHub `maciej-kotula`. Nigdy `git config --global`, force push, kluczy ani danych osobowych w repo.
- Zadanie dotykające 3+ plików: najpierw jednostronicowa specyfikacja w `docs/specs/`.

## Gdzie co leży
| Temat | Plik |
|---|---|
| Specyfikacja, fazy, kryteria | docs/specs/maly-design-system-v0.md |
| Decyzje z uzasadnieniem | docs/DECISIONS.md |
| Status i plan | poza repo; prowadzi właściciel |

## Zasady pracy z repo
- Nigdy nie commituj na main (wyjątek: pierwszy commit pustego repo). Każda praca na osobnej gałęzi, na końcu PR.
- Wypychaj gałąź po każdym commicie. Przed startem: git fetch origin, gałąź z aktualnego origin/main.
- Nie uruchamiaj `npm install` bez zmiany zależności. Nie regeneruj package-lock.json. Po zmianie zależności: `npm ci --dry-run`.
- Przed PR: `check:addresses`, testy i `check:dist` zielone.
- Bez trailerów (Co-authored-by itp.) i bez linków do sesji narzędzi. Merge przez squash, opis bez trailerów.

## Status projektu
Repo jest publiczne, więc zawiera tylko to, co techniczne. Status projektu prowadzi właściciel poza repo. Agent nie aktualizuje statusu, tylko dopisuje decyzje techniczne do `docs/DECISIONS.md` zaraz po ich podjęciu.
- Start sesji: przeczytaj docs/DECISIONS.md, gdy zadanie dotyka wcześniejszej decyzji; reszta kontekstu jest w README i docs/specs/.
- Decyzję techniczną dopisz do `docs/DECISIONS.md` od razu, gdy zapadła: data, decyzja, dlaczego.
- Do repo i dokumentów nie wpisuj kluczy, haseł, adresów prywatnych usług ani danych osobowych.
