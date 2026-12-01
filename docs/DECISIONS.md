# Decyzje

Format: data, decyzja, dlaczego. Najnowsze na dole.

## 2026-11-23: tokeny w JSON (DTCG) są źródłem prawdy
Z jednego źródła powstają CSS dla Next.js i, później, Swift dla iOS. Dlaczego: Tailwind CSS jako źródło nie przełoży się na Swift, a jedna struktura nazw ma obsługiwać trzy aplikacje na dwóch platformach.

## 2026-11-23: tryb jasny i ciemny w `$extensions.maciek.dark`
Jasna wartość w `$value`, ciemna w rozszerzeniu, jeden plik na motyw. Dlaczego: DTCG nie standaryzuje trybów, a jeden plik trzyma obie wartości obok siebie, co ułatwia przegląd różnic i późniejsze generowanie dynamicznych kolorów w Swifcie.

## 2026-11-23: wyjście CSS odtwarza przełącznik trybów z aplikacji bez zależności od Tailwinda
Tryb systemowy (`prefers-color-scheme`, chyba że wymuszono jasny) i wymuszony `data-theme="dark"` w zwykłym CSS. Dlaczego: zachowanie jest identyczne jak dziś w trenerze, a plik nie zależy od `@custom-variant`. Wariant `dark:` dla Tailwinda zostaje na razie w aplikacji; czy go przenieść, rozstrzygnie faza 2.

## 2026-11-23: nazwy semantyczne to nazwy trenera
`surface-page`, `surface-card`, `surface-sunken`, `fg`, `fg-muted`, `fg-faint`, `border`, `border-strong`, `brand`, `brand-soft`, `brand-ink`, `on-brand`. Dlaczego: rig ma dwa zestawy nazw (starsze i v2), więc mapowanie rigu na wspólne nazwy robimy w fazie 3, z pełnym obrazem różnic.

## 2026-11-23: faza 1 emituje tylko kolor i promień
Dlaczego: kryterium fazy to wierność wobec trenera, a trener definiuje dziś wyłącznie te tokeny. Odstępy już dają siatkę 4 px z Tailwinda, a cienie występują w trenerze sześć razy bez tokenów; odstępy, cienie i ruch wchodzą w fazie 4 razem z komponentami, żeby nie wymyślać ich bez użycia.

## 2026-11-23: narzędzia w czystym ESM JavaScript, bez TypeScript i ESLint w fazie 1
Dlaczego: to kilkadziesiąt linii skryptów z testami. TypeScript i ESLint wchodzą wraz z pakietem `web/` (React), gdzie mają realną wartość.

## 2026-11-23: dystrybucja przez tag git i zatwierdzany `dist/`
Dlaczego: aplikacje instalują pakiet z GitHuba bez budowania. CI (`check:dist`) pilnuje, że `dist/` zgadza się z tokenami. Do sprawdzenia w fazie 2; plan awaryjny to rejestr npm.

## 2026-11-23: jedne komponenty i zachowanie, aplikacje różnią się motywem
Struktura i zachowanie komponentów są wspólne, wygląd pochodzi z tokenów motywu. Dlaczego: jedna implementacja, wiele tożsamości. Motyw musi móc wyrazić więcej niż kolor, więc faza 4 definiuje też tokeny cienia, rozmycia tła, kroju pisma, promienia i ruchu. Gdy motyw potrzebuje innej struktury, jest to wariant komponentu, a nie kolejny motyw.

## 2026-11-23: na razie tylko przeglądarka, iOS po zakończeniu wersji desktopowej
Fazy 5 (wyjście Swift) i 6 (siłownia iOS) są odłożone do czasu skończenia fazy 4 i aplikacji webowych. Dlaczego: ograniczenie zakresu; system musi najpierw działać w dwóch aplikacjach Next.js. Struktura tokenów (JSON, DTCG) zostaje niezmieniona, więc późniejsze wyjście Swift nic nie psuje.

## 2026-11-23: repo nazywa się `ds-forge` i jest prywatne
Dlaczego: nazwa `ds` jest zbyt anonimowa; widoczność wybrana przez właściciela. Skutek: instalacja z gita na Vercelu wymaga dostępu do prywatnego repo (deploy key lub token), do sprawdzenia w fazie 2; plan awaryjny to prywatny pakiet npm. Nazwa pakietu zostaje `@maciek/ds`.

## 2026-11-25: podgląd komponentów to Storybook, bez osobnej strony
Dlaczego: standard w pracy Design Engineera, dodatek a11y, historia na wariant i przełącznik motywu i trybu bez pisania własnej strony. Strona tokenów będzie historią w Storybooku. Zbudowany Storybook można wystawić jako podgląd.

## 2026-11-25: `web/` jako workspace npm, TypeScript 6.0, pakiet `radix-ui`
Dlaczego: workspace trzyma React z dala od `tokens/` i generatora. TypeScript przypięty do `~6.0.3`, bo `typescript-eslint` 8.x wymaga wersji poniżej 6.1, a TypeScript 7 zepsułby lint. Radix przez jeden pakiet `radix-ui` (komponenty Select, Toggle, ToggleGroup). Wersje zgodne: React 19.3, Vite 8, Storybook 10.6, Tailwind 4.3.

## 2026-11-25: znane ostrzeżenia `npm audit` zostają
Sześć umiarkowanych (glob, minimatch) pochodzi z narzędzi deweloperskich (Style Dictionary, wtyczka dokumentacji Storybooka), nie z kodu dostarczanego do aplikacji. Dependabot będzie je podbijał; nie używamy `audit fix --force`.

## 2026-11-25: kontrakt semantyczny to 12 nazw, motyw może mieć więcej
Każdy motyw musi mieć 12 kolorów z fazy 1; `glass` dodaje `focus` i `overlay`. Dlaczego: komponenty potrzebują obwódki fokusu i tła szkła, a zmiana `trener` zmieniłaby jego wyjście. `trener` dostanie oba tokeny, gdy zacznie używać komponentów z systemu (faza 2); do tego czasu komponenty nie mogą zakładać ich istnienia w `trener`.

## 2026-11-25: do `@theme` trafiają tylko przestrzenie nazw Tailwinda
Kolor, cień, rozmycie, krój, krzywa (`ease`) i promień ze skali (`radius-*`) idą do `@theme static` i dają klasy (`rounded-lg`, `shadow-md`, `backdrop-blur-surface`). Czasy i sprężyna idą do `:root` (Tailwind nie ma dla nich przestrzeni nazw). Pojedynczy `--radius` trenera zostaje w `:root`, żeby jego wyjście się nie zmieniło. Ciemna wartość (`$extensions.maciek.dark`) działa dla każdego typu, nie tylko koloru.

## 2026-11-25: ruch i dostępność
Przy `prefers-reduced-motion` CSS zeruje czasy (`--duration-*: 0ms`). Sprężyny nie da się wyłączyć w CSS, więc moduł ruchu w `web/` sprawdza preferencję w JS (etap 3).

## 2026-11-25: znana luka kontrastu w trenerze
`fg-faint` na `surface-card` w trybie jasnym ma 2,68:1 (cel dla tekstu pomocniczego: 3:1). Nie zmieniam trenera w tym PR; luka jest jawnie zapisana w teście kontrastu i zniknie z listy, gdy ktoś ją naprawi.

## 2026-11-25: Storybook pokazuje na razie tylko motyw glass, z przełącznikiem trybu
Przełącznik motywu (glass/trener) wejdzie, gdy oba motywy będą miały pełny zestaw tokenów; `trener` nie ma jeszcze cieni, `focus` ani `overlay`, więc komponenty wyglądałyby w nim niepoprawnie. Przełącznik trybu (systemowy/jasny/ciemny) działa jak w aplikacjach (atrybut `data-theme`).

## 2026-11-25: stan ładowania przycisku to `aria-disabled`, nie `disabled`
Przycisk w stanie `loading` zostaje fokusowalny (nie gubi fokusu w trakcie operacji), ma `aria-busy`, a kliknięcia są ignorowane. Prawdziwy `disabled` jest osobnym stanem. Dla `asChild` (link) spinner się nie pojawia, bo `Slot` przyjmuje jedno dziecko.

## 2026-11-25: kontrola dostępności w jsdom nie obejmuje kontrastu
`jest-axe` w jsdom nie liczy kontrastu kolorów (brak renderowania CSS). Kontrast pilnuje test tokenów (`test/contrast.test.js`), a axe pilnuje struktury i nazw. Reguły kodu (brak sztywnych kolorów, `motion-reduce:` przy animacjach) sprawdza statyczny test `web/src/source-rules.test.ts`. Przy zmianie klasy koloru w komponencie kontrast nie jest liczony per komponent; to ryzyko do rozważenia w etapie 4 (test w przeglądarce).

## 2026-11-25: ruch w komponentach czyta tokeny z CSS (`web/src/lib/motion.ts`)
Czasy, krzywa i sprężyna są czytane raz, przy montowaniu, ze stylu obliczonego `:root` (`--duration-*`, `--ease-standard`, `--spring-*`); brakujące wartości zastępują domyślne. Przy `prefers-reduced-motion` wszystkie przejścia mają czas 0 (`useReducedMotion` z Motion). Skutek: zmiana motywu zmienia ruch bez zmian w komponentach, ale zmiana motywu w trakcie działania strony nie odświeży już zamontowanych komponentów (do rozważenia, jeśli pojawi się przełącznik motywu w aplikacji).

## 2026-11-25: ToggleGroup w trybie `single` nie pozwala odznaczyć wybranej pozycji
Zachowanie segmentów jak w kontrolkach Apple: zawsze jedna wybrana pozycja po pierwszym wyborze. Różni się od domyślnego Radixa (ponowny klik odznacza); tryb `multiple` zachowuje się jak w Radixie. Tło wybranej pozycji przesuwa się sprężyną przez `layoutId` Motion.

## 2026-11-25: Select animuje tylko wejście listy
Wejście przez `starting:` (@starting-style) z czasem i krzywą z tokenów, bez animacji wyjścia, bo Radix odmontowuje listę od razu, gdy nie ma animacji CSS (keyframes). Przeglądarki bez `@starting-style` (Safari przed 17.5) pokażą listę bez animacji wejścia. Lista ma półprzezroczyste tło (`overlay`) z rozmyciem; kontrast tekstu zależy od treści pod spodem, co rozstrzygnie przegląd wizualny.

## 2026-11-25: uzupełnienia jsdom dla Radixa w `web/src/test-setup.ts`
jsdom nie ma `ResizeObserver`, `hasPointerCapture`, `scrollIntoView` ani `matchMedia`, które czytają Radix i Motion; setup dodaje ich atrapy. Przy otwartej liście Radix ukrywa resztę strony (`aria-hidden`), więc testy szukają triggera z opcją `hidden`.

## 2026-11-25: podgląd Storybooka na Vercelu z hasłem w Routing Middleware
Dlaczego: ocena wyglądu bez lokalnej instalacji, a repo jest prywatne, więc podgląd nie może być publiczny. Hasło sprawdza `middleware.ts` po stronie serwera (nagłówek Basic, porównanie w stałym czasie); wartość to zmienna `PREVIEW_PASSWORD` ustawiana przez właściciela w panelu Vercela, więc nie przechodzi przez repo ani rozmowy. Bez zmiennej odpowiedź to 503 (domyślnie zamknięte). Zależność: `@vercel/functions` (wymagana przez `next()` poza Next.js). Nagłówki HTTP muszą być ASCII, co wyłapał test (nazwa realm bez polskich znaków).

## 2026-11-25: hasło podglądu dekodowane jako UTF-8 i z obciętymi białymi znakami zmiennej
Dlaczego: pierwsza wersja dekodowała nagłówek Basic jako Latin-1, więc hasło z polskimi znakami nigdy by nie przeszło; wartość zmiennej z końcową spacją lub nową linią (częsty skutek wklejenia) też blokowała logowanie. Dane bez dwukropka są odrzucane. Testy obejmują te trzy przypadki.

## 2026-11-27: zestaw A komponentów przed przeglądem wyglądu
Decyzja właściciela: dodać komplet podstawowych komponentów (`Input`, `Textarea`, `Checkbox`, `Switch`, `Card`, `Tabs`, `Tooltip`, `Dialog`) przed oceną wyglądu, żeby stylować wszystko naraz. Spec: `docs/specs/komponenty-zestaw-a.md`. Zachowanie z Radixa lub natywnych elementów, wygląd wyłącznie z tokenów, bez zmian w `tokens/`.

## 2026-11-27: brak stanu błędu pól formularza
Kontrakt kolorów nie ma tokenu `danger`, więc `aria-invalid` nie ma osobnego wyglądu. Dodanie tokenu zmienia kontrakt motywów (także `trener`) i jest osobną decyzją; do tego czasu błąd trzeba komunikować tekstem przy polu.

## 2026-11-27: tło Dialogu to token `overlay`, nie kolor tekstu z przezroczystością
Pierwsza wersja używała `fg` z przezroczystością, co w trybie ciemnym rozjaśniało stronę zamiast ją przyciemniać. `overlay` (szkło z rozmyciem) działa poprawnie w obu trybach i nie wymaga nowego tokenu. Skutek: w trybie jasnym tło jest prawie białe, a okno oddzielają ramka i cień; do oceny wizualnej.

## 2026-11-27: styl trenera (Theme 3 D z canvasa) jako osobny motyw `t3d`
Opcja A wybrana przez właściciela: nowy motyw obok `trener`, bez nadpisywania. Dlaczego: test wierności wiąże `trener` z CSS działającej aplikacji, więc nadpisanie rozjechałoby tokeny i aplikację do czasu przebudowy ekranów. Spec: `docs/specs/motyw-t3d.md`.

## 2026-11-27: `danger` w `t3d` ciemniejszy niż w canvasie (jasny tryb)
Canvas ma `#E5432E` (4,06:1 z białym tekstem). Używam `#D93B26` (4,56:1), żeby tekst na przycisku błędu spełniał 4,5:1. Dochodzą też pary `danger` i `accent` do testu kontrastu. `danger` zamyka lukę zapisaną przy polach formularza (brak stanu błędu); styl pól z `aria-invalid` to osobny krok.

## 2026-11-27: kilka motywów w jednym Storybooku przez zawężone pliki CSS
Dlaczego: `@theme static` kompiluje się w czasie budowy, więc dwa motywy nie przełączą się na żywo. Generator dostał opcję `scope` i emituje obok `<motyw>.css` plik `<motyw>.scoped.css`: te same wartości pod `:root[data-ds-theme="<motyw>"]`, bez `@theme`, z wyższą specyficznością niż motyw bazowy (jasny, systemowy ciemny i wymuszony ciemny) i z własnym blokiem reduced-motion na końcu. Klasy Tailwinda czytają zmienne, więc komponenty zmieniają wygląd bez zmian w kodzie. Bazowym motywem w Storybooku zostaje `glass`; wyjścia `<motyw>.css` dla aplikacji się nie zmieniły (test wierności `trener` zielony).

## 2026-11-27: kroje T3D w Storybooku z Google Fonts, w aplikacji lokalnie
Storybook ładuje Hanken Grotesk, Unbounded i IBM Plex Mono z sieci (`preview-head.html`). Aplikacja ma je ładować lokalnie (`next/font`), co rozstrzygniemy przy podpinaniu trenera.

## 2026-11-27: promień kontrolek jako osobne tokeny `radius-control` i `radius-control-lg`
Dlaczego: styl T3D ma pigułkowe przyciski, pola i zakładki, a `radius-md` służy też kartom, listom i okienkom, więc jego zmiana rozbiłaby resztę. Przyciski, przełączniki, pola, trigger Select, zakładki i grupa przełączników używają `rounded-control` (małe i średnie) oraz `rounded-control-lg` (duże, kontener grupy). W `glass` wartości równają się dotychczasowym (12 i 20 px), więc jego wygląd się nie zmienił; w `t3d` oba to 9999 px. `Textarea` zostaje przy `radius-md`, bo pigułka na polu wieloliniowym wygląda źle.

## 2026-11-27: nowe tokeny `shadow-inset`, `shadow-glow` i `gradient-accent`
`shadow-inset` (wciśnięty, np. tor przełącznika i kontener zakładek), `shadow-glow` (poświata) i `gradient-accent` (gradient marki). Typ `gradient` to rozszerzenie DTCG o kąt: `{ angle, stops: [{ color, position 0..1 }] }`, wartość ciemna w `$extensions.maciek.dark` jak przy innych typach; trafia do `:root` jako zmienna, użycie przez `var(--gradient-accent)`. Oba motywy używane przez komponenty (`glass`, `t3d`) muszą mieć ten sam zestaw tokenów komponentowych; pilnuje tego test `kontrakt komponentów`. Motyw `trener` ma ich jeszcze brak (komponentów nie używa), uzupełni się przy podpinaniu trenera.

## 2026-11-27: ekrany z canvasa jako historie, makiety elementów domenowych
Wszystkie pięć ekranów (Dziś, Plan, Skale, Lekcje, Słuch) zbudowane z komponentów systemu w `web/src/screens/`. Gryf, pierścień planu i miernik to makiety (przerywana ramka), bo zostają w aplikacji. Glass dostał `radius-xl` i `font-display`, żeby kontrakt komponentów był spójny między motywami.

## 2026-11-27: wierne odtworzenie ekranów canvasa
Pierwsza wersja ekranów odbiegała od canvasa (zwykły zielony przycisk, makiety zamiast gryfu i pierścienia). Teraz: główne wezwanie to biały przycisk `contrast` (odwrócone barwy, wersaliki), karta bieżącego zadania ma gradientową obwódkę (`Card variant="accent"`, token `gradient-edge`), tag powtórki to `Badge warning` (token `warning`). Pierścień planu, gryf, miernik i sześciokąty są odrysowane w `web/src/screens/parts.tsx` wyłącznie na tokenach; w aplikacji zostają własne.

## 2026-11-27: repo zostaje prywatne, instalacja z gita jako źródła TypeScript
Dlaczego: trener i kolejne aplikacje mają brać system jako zależność. Zależność z gita w npm nie bierze podkatalogu, więc pakiet to korzeń repo (`@maciek/ds` 0.1.0, tag `v0.1.0`) z eksportami `.` (komponenty, `"use client"`), `./utils` (czyste funkcje, bezpieczne na serwerze) i `./css/*.css`. Bez kroku budowania: aplikacja transpiluje źródła (`transpilePackages`). Rozważone było upublicznienie repo (zero tokenów), właściciel wybrał prywatne; cena: w każdej aplikacji na Vercelu fine-grained token tylko do odczytu (`GH_DS_TOKEN`) i własny Install Command. Nazwa pakietu zostaje `@maciek/ds` (GitHub Packages wymagałby zakresu `@maciej-kotula`). Hasło Storybooka (`PREVIEW_PASSWORD`) zostaje. `@vercel/functions` jest w devDependencies, żeby aplikacje go nie ciągnęły.

## 2026-11-27: jedno publiczne repo, status poza repo (zastępuje decyzję o prywatnym repo z tokenem)
Dlaczego: tokeny w każdej aplikacji i własny Install Command to koszt bez zysku, bo w repo nie ma nic poufnego (skanowanie `check:addresses`, brak danych osobowych w `docs/`). Repo jest publiczne, licencja MIT, instalacja z gita bez żadnych tokenów. Decyzje techniczne zostają w `docs/DECISIONS.md`; plan i status prowadzę poza repo, więc `docs/PROGRESS.md` zniknął. Odrzucone: drugie, prywatne repo na notatki (dwa miejsca do pilnowania przy jednym autorze) i Notion (poza obiegiem pracy z agentami).

## 2026-12-01: publiczne repo, czysta historia od jednego commita
Repo `ds-forge` jest publiczne. Historia zaczyna się od jednego commita. Poprzednie repo zostaje prywatne pod nazwą `ds-forge-archiwum`. Dlaczego: w źródłach nie ma nic poufnego, a instalacja z gita nie wymaga tokenu. Zastępuje opis prywatnego repo albo tokenu dostępu w: „repo nazywa się `ds-forge` i jest prywatne” (2026-11-23), „podgląd Storybooka na Vercelu z hasłem w Routing Middleware” (2026-11-25, zdanie „repo jest prywatne”) i „repo zostaje prywatne, instalacja z gita jako źródła TypeScript” (2026-11-27, `GH_DS_TOKEN`).
