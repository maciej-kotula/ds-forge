# Mały design system: specyfikacja v0 (tokeny JSON, web + SwiftUI)

Data: 2026-11-17. Kopia specyfikacji z projektu; ten plik w repo jest wersją obowiązującą dla `ds`.

## Cel i decyzje

Jeden system z jedną strukturą tokenów, zapisanych w JSON, z którego powstają CSS dla dwóch aplikacji webowych. Wyjście Swift dla iOS jest odłożone (patrz Backlog).

- **Struktura jedna, motywy jako wartości.** Trener skal zostaje jasny i ciepły, Rig Explorer ciemny i sceniczny; różnią się wartościami, nie nazwami tokenów.
- **Źródło prawdy to JSON** w formacie DTCG, nie Tailwind CSS. Z niego Style Dictionary generuje CSS z `@theme` (Next.js) i Swift (SwiftUI).
- **Trener i Rig Explorer zostają webowe:** Next.js 15, Tailwind v4, Radix.
- **Siłownia to natywna aplikacja iOS w SwiftUI, napisana od zera.** Cel: portfolio i dowód pracy na wielu platformach. Obecna `piwnica` (jeden plik HTML) służy tylko jako referencja modelu danych i wyglądu.
- **Tokeny domenowe zostają w aplikacjach:** `hit` / `miss` / `wood` w trenerze, `cat-*` / `conf-*` / `cable` w rigu. System ich nie zna.

## Architektura tokenów

Cztery warstwy; tylko dwie pierwsze są wspólne, a motyw zmienia wartości drugiej.

| Warstwa | Co zawiera | Gdzie mieszka | Przykłady |
| --- | --- | --- | --- |
| 1. Prymitywy | surowe wartości: skale kolorów, kroje, rozmiary, promienie | system, osobny plik per motyw | `amber-500`, `radius-8` |
| 2. Semantyczne | role o stałych nazwach, wspólne dla wszystkich aplikacji | system, wartości per motyw | `bg`, `surface`, `fg`, `fg-muted`, `border`, `brand`, `on-brand`, `focus` |
| 3. Komponentowe | wiązania komponentu z rolami | system, od v0.2 | `button-bg`, `badge-fg` |
| 4. Domenowe | znaczenie specyficzne dla produktu | aplikacja, nie system | `hit`, `miss`, `wood`, `cat-amp`, `conf-disputed` |

**Punkt wyjścia z danych:** trener ma 69 tokenów, rig 103. Wspólnych nazw jest 58, ale tylko 38 ma te same wartości (głównie standardowe nazwy shadcn: `background`, `primary`, `ring`). Pozostałe 20, w tym `fg`, `fg-muted`, `border`, `border-strong`, `brand`, `brand-ink`, `brand-soft`, `on-brand`, to pierwsze tokeny semantyczne z różnymi wartościami w dwóch motywach.

**Zasady:** aplikacja używa wyłącznie warstwy 2–4, nigdy prymitywów. Tokeny domenowe odwołują się do semantycznych, kiedy to możliwe. Zakaz sztywnych kolorów w komponentach, zgodnie z `AGENTS.md`.

## Repo i dystrybucja

Jedno publiczne repo `ds-forge` na koncie `maciej-kotula` (licencja MIT). Instalacja z gita nie wymaga tokenu ani deploy key.

| Katalog | Zawartość | Wynik |
| --- | --- | --- |
| `tokens/` | źródło w JSON (DTCG), motywy `trener`, `rig`, później `silownia` | `dist/css/<motyw>.css` z `@theme`, `dist/swift/Tokens.swift` |
| `web/` | komponenty React: Radix + cva, Storybook z dodatkiem a11y | pakiet `@maciek/ui` |
| `ios/` | Swift Package `MaciekDS`: wygenerowane tokeny, później komponenty SwiftUI | pakiet SPM |
| `docs/` | zasady, `DECISIONS.md` | decyzje techniczne (status poza repo) |

**Jak aplikacje to biorą (decyzja robocza, do sprawdzenia w fazie 2):** wersje jako tagi git (`v0.1.0`). Aplikacje Next.js instalują pakiet jako zależność z GitHuba, a `dist/` jest zatwierdzany przy wydaniu, żeby instalacja nie musiała niczego budować. Aplikacja iOS dodaje Swift Package z tego samego repo przez Xcode. Jeśli instalacja z git okaże się niewygodna, przejście na rejestr npm to zmiana jednej linii w `package.json`.

**Praca w repo:** zasady jak w trenerze i rigu: gałąź i PR, brak commitów na `main`, CI z `check:addresses`, testami i kontrolą tokenów, wpis w `DECISIONS.md` przy decyzjach.

## Zakres v0.1

Wersja 0.1 obejmuje tylko to, co dziś już istnieje w obu aplikacjach i da się sprawdzić maszynowo.

**Tokeny**
- Kolor semantyczny, ok. 20 ról, w dwóch motywach.
- Typografia: skala rozmiarów wspólna, kroje per motyw (trener Geist, rig Hanken Grotesk, IBM Plex Mono i Big Shoulders).
- Promień: jedna skala zamiast osobnych (trener 8 tokenów, rig 11).
- Odstępy, cienie i czas animacji: dziś nie ma ich w żadnej aplikacji jako tokenów, więc v0.1 je definiuje i dopiero potem aplikacje je przyjmują.

**Komponenty (przeniesione z istniejących)**
- `Button`, `Badge`, `Toggle`, `ToggleGroup`, `Select` na Radix i cva.

**Kontrole maszynowe**
- Kontrast: sprawdzian z rig-explorera (`contrast.test.ts`) staje się testem tokenów dla każdego motywu.
- `focus-visible` i `prefers-reduced-motion` w każdym komponencie, z testem.
- Storybook z dodatkiem a11y, jedna historia na wariant.
- Test, że żaden komponent nie zawiera sztywnego koloru.

**Poza zakresem v0.1:** komponenty domenowe (gryf, kabel, karta nuty), komponenty SwiftUI, tokeny komponentowe.

## Fazy

Kolejność z kryteriami wyjścia, a nie harmonogram. Każda faza kończy się działającym stanem obu aplikacji.

1. **Repo `ds` i tokeny trenera w JSON.**
   - Kryterium wyjścia: JSON przechodzi walidację, Style Dictionary generuje CSS, a wartości zgadzają się z trenerem (test wierności; zrzuty ekranu w fazie 2).
2. **Trener na systemie.**
   - Kryterium wyjścia: trener importuje CSS z `ds`, testy i CI zielone, brak sztywnych kolorów, zrzuty bez różnic.
3. **Motyw rig i migracja Rig Explorera.**
   - Kryterium wyjścia: oba motywy z tych samych nazw tokenów, testy i CI zielone, test kontrastu dla obu motywów.
4. **Komponenty i Storybook.**
   - Kryterium wyjścia: pięć komponentów z historią per wariant, dodatek a11y bez błędów, tag `v0.1.0`.

## Backlog: iOS (odłożone)

Na razie tylko przeglądarka. Warunek startu: trener i rig działają na systemie, jest tag `v0.1.0` i co najmniej jedna aplikacja opublikowana. Do tego czasu siłownia zostaje jako `piwnica` (HTML).

- **Wyjście Swift:** `Tokens.swift` i Swift Package budują się w Xcode, a ekran tokenów w SwiftUI zgadza się ze stroną `/tokens` w rigu.
- **Siłownia iOS:** osobna specyfikacja, zanim powstanie kod. Wejście: decyzje o zakresie (log czy plan i progresja) i o synchronizacji dwojga użytkowników.

## Ryzyka i pytania otwarte

**Ryzyka**
- **Czas.** System jest czwartym projektem obok trzech produktów; v0.1 obejmuje tylko to, co już istnieje.
- **Dwie tożsamości.** Wspólne nazwy semantyczne mogą wymusić kompromisy między jasnym trenerem a ciemnym rigiem; wyjdą w fazie 3.
- **Instalacja z git.** Może okazać się niewygodna; plan awaryjny to rejestr npm.
- **Wynik Swift.** Jeśli Style Dictionary da słaby kod, `Tokens.swift` powstaje z tego samego JSON jednym skryptem.
- **Apple Developer.** Bez płatnego konta aplikacja wgrana na telefon wygasa po 7 dniach; konto trzeba założyć przed fazą 6.
- **Dowód dla Staff.** Jednoosobowy system pokazuje strukturę i rygor, ale nie przyjęcie między zespołami; ten sygnał musi pochodzić z pracy zawodowej.

**Pytania otwarte**
- [ ] Czy siłownia tylko loguje treningi, czy też planuje i prowadzi progresję?
- [ ] Jak synchronizować dwóch użytkowników w aplikacji iOS?
- [ ] Czy siłownia ma własny motyw (jasny czy ciemny), czy dziedziczy po jednym z istniejących?
