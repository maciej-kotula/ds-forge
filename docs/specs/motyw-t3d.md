# Motyw T3D (wdrożenie stylu trenera)

Decyzja właściciela (2026-11-27, opcja A): styl „Theme 3 D" z canvasa Trener skal wchodzi do ds-forge jako nowy, osobny motyw `t3d`. Obecny motyw `trener` zostaje bez zmian, więc działająca aplikacja i test wierności nie zależą od tego zadania.

## Źródło
Canvas (strona „Aktualny · Theme 3 D", stan z 2026-11-24): ciemny motyw główny, jasny pomocniczy; mobile 390 px i desktop 1280 px. Wartości wyciągnięte z plików canvasa (kolory, kroje, promienie, cienie). To propozycja do oceny, nie kopia 1:1: tam gdzie canvas łamał kontrast, wartość jest korygowana.

## Etapy (osobne PR-y)
1. **Tokeny `t3d`** (ten PR): kolory (17 nazw: 12 z kontraktu plus `focus`, `overlay`, `danger`, `on-danger`, `accent`), promienie (`sm` 6, `md` 14, `lg` 24, `xl` 34, `full`), cienie, rozmycie, kroje (`sans` Hanken Grotesk, `display` Unbounded, `mono` IBM Plex Mono), ruch jak w `glass`. Testy kontrastu obejmują nowy motyw.
2. **Storybook z przełącznikiem motywu** (glass / t3d), gotowe: drugi plik CSS ze zmiennymi zawężonymi do `[data-ds-theme]`, ładowanie krojów, ocena komponentów w nowym stylu. Wymaga opcji zakresu w generatorze.
3. **Brakujące elementy stylu**, gotowe (token `radius-control`, `shadow-inset`, `shadow-glow`, `gradient-accent`; poświata za pierścieniem planu jest elementem domenowym aplikacji): gradient marki (błękit do fioletu), cienie wciśnięte, poświata za pierścieniem planu, pigułkowe przyciski (potrzebny osobny token promienia kontrolek, bo `radius-md` służy też polom i kartom).
4. **(zrobione, w PR)** **Ekrany z canvasa** (Dziś, Plan, Skale, Lekcje, Słuch) jako historie Storybooka z naszych komponentów; elementy domenowe (gryf, pierścień planu, miernik) zostają w aplikacji.
5. **Trener przechodzi na motyw** razem z przebudową ekranów (faza 2 planu).

## Korekta wartości względem canvasa
`danger` w trybie jasnym: canvas ma `#E5432E`, co daje 4,06:1 z białym tekstem (poniżej 4,5:1 dla tekstu). Używam `#D93B26` (4,56:1). Reszta par przechodzi bez zmian.

## Poza zakresem tego PR
Generator bez zmian, komponenty bez zmian, Storybook nadal pokazuje tylko `glass`.

## Ryzyka
- Kroje pochodzą z Google Fonts; aplikacja załaduje je lokalnie (`next/font`), Storybook z sieci. Wpływa na wydajność i prywatność, do decyzji w etapie 2.
- Wartości ciemnych powierzchni (`surface-card`, `surface-sunken`) to przybliżenie półprzezroczystych warstw z canvasa na stałe kolory.
