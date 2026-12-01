# Komponenty: zestaw A

Decyzja właściciela (2026-11-27): dodać komplet podstawowych komponentów przed przeglądem wyglądu, żeby stylować wszystko naraz. Ta sama zasada co przy etapie 3: zachowanie i dostępność z Radixa (albo natywny element), wygląd wyłącznie z tokenów motywu.

## Zakres
`Input`, `Textarea`, `Checkbox`, `Switch`, `Card`, `Tabs`, `Tooltip`, `Dialog`. Tylko przeglądarka, motyw `glass`. Bez zmian w `tokens/` i w kontrakcie 12 kolorów.

## API (skrót)
- **Input, Textarea:** natywne elementy z klasami; wszystkie atrybuty HTML przechodzą dalej. Nazwę dostępną daje `<label>` albo `aria-label` (komponent jej nie wymyśla).
- **Checkbox:** Radix; stan `checked` może być `true`, `false` lub `"indeterminate"` (kreska zamiast ptaszka).
- **Switch:** Radix; `role=switch`, kciuk przesuwany przejściem z tokenów czasu.
- **Card:** `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`; to zwykłe `div` i nagłówek, bez zachowania.
- **Tabs:** Radix (`Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`); strzałki, Home/End, aktywacja przy fokusie jak w Radixie. Bez animowanego wskaźnika (do rozważenia po przeglądzie).
- **Tooltip:** Radix (`TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent`); pojawia się też przy fokusie z klawiatury, wejście przez `starting:`.
- **Dialog:** Radix (`Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose`); zamykanie Escape i klik w tło, fokus uwięziony w oknie, przycisk zamknięcia z etykietą `closeLabel` (domyślnie „Zamknij"). Tytuł jest wymagany przez dostępność.

## Kontrole maszynowe
Jak w etapie 3: testy klawiatury i fokusu, `jest-axe` na każdym komponencie, test statyczny (bez sztywnych kolorów, `motion-reduce:` przy animacjach), historia Storybooka na wariant i stan, CI bez zmian.

## Poza zakresem (świadomie)
- **Stan błędu pól:** kontrakt kolorów nie ma tokenu `danger`; dodanie go to zmiana kontraktu motywów (także `trener`), więc osobna decyzja. Do tego czasu `aria-invalid` nie ma osobnego wyglądu.
- Animacja wyjścia Dialogu i Tooltipu (Radix odmontowuje od razu bez keyframes), jak w `Select`.
- Popover, DropdownMenu, Slider, Toast, Skeleton (zestaw C).

## Ryzyka
- Tło za Dialogiem to token `overlay` z rozmyciem (w trybie jasnym prawie białe, w ciemnym przyciemnia); okno oddziela od niego ramka i cień. Do oceny wizualnej.
- Dialog w jsdom: Radix chowa resztę strony (`aria-hidden`), testy szukają elementów z opcją `hidden`.
- Półprzezroczyste tło Dialogu i Tooltipu nie jest sprawdzane kontrastem per komponent; rozstrzygnie przegląd wizualny (jak przy `Select`).
