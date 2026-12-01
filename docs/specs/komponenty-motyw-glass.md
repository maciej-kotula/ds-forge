# Komponenty i motyw `glass` (faza 4, przyspieszona)

Decyzje właściciela (2026-11-23): pierwszy motyw pod komponenty to nowy motyw w stylu Apple; zakres to `Button`, `Badge`, `Toggle`, `ToggleGroup`, `Select` oraz tokeny i presety ruchu. Tylko przeglądarka.

## Cel
Pięć komponentów i wspólny ruch, których wygląd w całości pochodzi z tokenów motywu. Kryterium: ten sam kod komponentów da się przełączyć na inny motyw bez zmian w komponentach.

## Zakres tokenów (dochodzą do JSON)
- **Kolor:** te same 12 nazw semantycznych co w `trener`, plus `focus` (obwódka fokusu) i `overlay` (tło szkła). Wartości `glass` proponuję w pierwszej wersji; ocena wyglądu jest po stronie właściciela (Storybook, zrzuty), nie zgadywana z kodu.
- **Cień:** `shadow-sm`, `shadow-md`, `shadow-lg`, każdy jako kilka warstw (mały ostry plus duży miękki), w trybie jasnym i ciemnym.
- **Rozmycie:** `blur-surface`, `blur-overlay`.
- **Promień:** skala `radius-sm/md/lg/full`.
- **Ruch:** czasy (`duration-fast/base/slow`), krzywa (`ease-standard`), sprężyna (`spring-stiffness`, `spring-damping`). Tryb `prefers-reduced-motion` zeruje czasy i wyłącza sprężynę.
- **Krój:** stos systemowy (`-apple-system`, SF, z awaryjnym Inter-podobnym sans), bez ładowania fontów.
- Generator CSS rozszerzamy o te typy (`shadow`, `duration`, `cubicBezier`). Wyjście `trener` nie zmienia się, test wierności to pilnuje.

## Komponenty
- **Pakiet `web/`** w repo: React 19, TypeScript strict, Radix Primitives, cva, Tailwind v4, Motion. Eksport: `@maciek/ds/web`.
- **Komponenty:** `Button` (warianty, rozmiary, stan ładowania), `Badge`, `Toggle`, `ToggleGroup`, `Select`. Zachowanie i dostępność z Radixa; wygląd wyłącznie z tokenów (klasy Tailwinda na zmiennych `--*`).
- **Ruch:** jeden moduł presetów (`motion.ts`) czytający tokeny; komponenty nie mają własnych czasów.
- **Domenowe** (gryf, kabel, karta nuty) zostają w aplikacjach.

## Kontrole maszynowe
- **Kontrast** każdej pary `fg` na `surface-*` i `on-brand` na `brand`, w obu trybach, test w Vitest (próg WCAG AA).
- **Brak sztywnych kolorów** w `web/`: test przeszukuje źródła.
- **Dostępność:** testy interakcji (klawiatura, fokus) w Testing Library oraz `jest-axe` na każdym wariancie.
- **Ruch:** test, że przy `prefers-reduced-motion` komponenty nie animują.
- **Storybook** z dodatkiem a11y, jedna historia na wariant, przełącznik motywu i trybu.
- CI dostaje: typecheck, lint, testy `web/`, build Storybooka.

## Decyzje techniczne
- TypeScript strict i ESLint wchodzą wraz z `web/` (tak zapisano w DECISIONS).
- `web/` to osobny podpakiet w tym repo (workspaces), żeby `tokens/` i generator zostały bez Reacta.
- Aplikacje konsumują CSS z `dist/` i komponenty z `web/`; dopisanie ścieżki pakietu do `@source` Tailwinda jest wymagane i trafi do README.

## Poza zakresem
Wyjście Swift, komponenty SwiftUI, tokeny komponentowe (warstwa 3), migracja aplikacji (faza 2 i 3).

## Etapy (każdy to osobny PR, zielone CI)
1. Tokeny `glass` i rozszerzony generator (testy poprawności, kontrastu, wierność trenera bez zmian).
2. Szkielet `web/`, Storybook, `Button` i `Badge` z komplet testów.
3. `Toggle`, `ToggleGroup`, `Select` i moduł ruchu.
4. Zrzuty i przegląd wyglądu przez właściciela; korekty wartości tokenów; tag `v0.1.0`.

## Ryzyka
- **Wygląd:** wartości kolorów i cieni to decyzja projektowa; pierwsza wersja jest propozycją do poprawy po obejrzeniu Storybooka.
- **Szkło w CSS** jest przybliżeniem Liquid Glass, nie kopią.
- **Radix w trybie React 19 i Tailwind v4:** wersje do potwierdzenia przy instalacji; nie zakładam bez sprawdzenia.
- **Prywatne repo:** instalacja w aplikacjach wymaga dostępu (zob. DECISIONS).
