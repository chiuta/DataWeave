# DataWeave

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 8.4.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna · **Offline:** pełny

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Warsztat do wizualizacji i analizy danych tabelarycznych, bezpośrednio w przeglądarce.

**Aplikacja online:** https://chiuta.github.io/DataWeave/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

DataWeave to jednoplikowa aplikacja HTML do eksploracji plików CSV, TSV, JSON i Excel (.xlsx): tabela, statystyki, wykresy, tabela przestawna i korelacje. Jest przeznaczona, jak określa to sama aplikacja, dla dziennikarzy, badaczy i nauczycieli; Twoje dane pozostają na Twoim urządzeniu.

## Funkcje

- Wczytywanie przez przeciągnięcie pliku, „Choose file” lub „Paste data” (CSV, TSV, JSON); trzy demonstracyjne zbiory danych: Iris (kwiaty, klasyczne 150 wierszy), European Cities, Monthly Sales.
- Karty Tabela (sortowanie kliknięciem w dowolne miejsce komórki nagłówka lub Enter/spacja na nazwie), Statystyki, Wykresy, Tabela przestawna, Korelacje.
- Wiele filtrów („+ Add”, „Clear all”).
- Narzędzia danych: usuwanie duplikatów, przycinanie białych znaków, kolumna obliczana, zmiana kolejności i ukrywanie kolumn.
- Wykresy: słupkowy, liniowy, punktowy, histogram, wykres pudełkowy, mapa cieplna, kołowy; agregacje (suma, średnia, mediana, liczba, minimum, maksimum, odchylenie standardowe), kolor według kolumny, Top-N, poziomy, etykiety wartości, skumulowany.
- Regresja (liniowa, logarytmiczna, wykładnicza, potęgowa, wielomianowa stopnia 2 i 3), przedziały ufności i predykcji (90/95/99%), krzywa normalna, średnia/mediana, średnia ruchoma.
- Tabela przestawna z wierszami, opcjonalnymi kolumnami, wartością i agregacją; eksport do CSV.
- Korelacje Pearsona lub Spearmana, z eksportem do SVG/PNG.
- „Save session” / „Load session”; eksport statystyk, JSON, CSV; wykresy jako SVG lub PNG.
- Kolumna obliczana z operatorami arytmetycznymi, porównaniami, operatorem trójargumentowym i funkcjami (sqrt, log, log10, abs, round, floor, ceil, min, max, pow, exp, sin, cos, pi), obliczana bez `eval`.
- Motyw jasny/ciemny (przycisk ☾) i interfejs w 7 językach: English, Română, Français, Italiano, Español, Português, Deutsch.
- **Import z Excela, `.xlsx` / `.xlsm` (8.1.0):** przeciągnij lub wybierz skoroszyt; odczytywany jest pierwszy *widoczny* arkusz, formuły pokazują ostatnio obliczoną wartość, daty są rozpoznawane na podstawie stylów komórek. Odczyt odbywa się w całości w przeglądarce za pomocą zwięzłego czytnika (ZIP przez `DecompressionStream`, XML przez `DOMParser`); bez biblioteki, bez sieci. Pliki chronione hasłem nie są obsługiwane.
- **Stary Excel `.xls` (Excel 97-2003, BIFF8) (8.2.0):** odczyt za pomocą ręcznie napisanego czytnika OLE2/BIFF8 (pierwszy widoczny arkusz, tekst, liczby, RK, wartości logiczne, zapisane wartości formuł, daty z formatów liczb, systemy 1900/1904). **Nieodczytywane:** pliki zaszyfrowane hasłem (czytelny komunikat), pliki BIFF2-5 (Excel 95 i starsze; czytelny komunikat), arkusze makr/wykresów. Testowano wyłącznie na plikach utworzonych w LibreOffice (filtr `MS Excel 97`), **nie na plikach zapisanych przez sam Microsoft Excel**; przypadki zaszyfrowane/BIFF5 są symulowane przez zmianę jednego bajtu (tylko wykrywanie).
- **Parquet `.parquet` (8.2.0):** tabele płaskie (bez list/map/struktur), strony danych v1 i v2, kodowania PLAIN, słownikowe i RLE (wartości logiczne), kompresja **brak, SNAPPY i GZIP**. Typy: wartości logiczne, int32/int64 (dokładnie, przez BigInt), float/double, tekst, data, znacznik czasu (ms/µs/ns, wyświetlany w UTC), decimal, INT96. **Nieodczytywane (czytelny komunikat):** kompresja ZSTD/LZ4/BROTLI/LZO, kodowania DELTA_* i BYTE_STREAM_SPLIT, kolumny zagnieżdżone, pliki zaszyfrowane. Testowano na plikach zapisanych przez pyarrow 26 (nie na wynikach ze Spark/DuckDB/Hive); cały plik jest wczytywany do pamięci (bez strumieniowania).
- **Test wydajności (8.1.0):** `tests/perf.test.mjs` generuje na stronie syntetyczne pliki CSV (8 kolumn) i mierzy wczytywanie oraz przełączanie kart. Orientacyjny przebieg na współdzielonym kontenerze z 2 vCPU i bardzo dużym obciążeniem (średnie obciążenie ≈ 37, więc są to wartości górne; powtórz na swoim komputerze): 50 000 wierszy (2,4 MB) ≈ 7 s wczytywania; 200 000 wierszy (9,8 MB) ≈ 15 s; 500 000 wierszy (24,9 MB) ≈ 32 s, przy pamięci JS około 290 MB; karty Statystyki i Korelacje rosną w przybliżeniu liniowo wraz z liczbą wierszy. **Parsowanie i wnioskowanie typów działają w głównym wątku (jeszcze bez Web Workera ani strumieniowania - planowane)**, więc strona nie reaguje podczas wczytywania dużego pliku.
- Szybka ścieżka w parsowaniu liczb (identyczne wyniki, sprawdzone testem na 9 000 ciągów) oraz uwaga o `.xlsx` w strefie upuszczania.
- Eksport wykresów do SVG/PNG już istniał („⬇ SVG” / „⬇ PNG”).

## Nowe funkcje (7.2.0)

- **Wyszukiwanie w tabeli według trafności** (BM25, tolerancja literówek, ignorowanie znaków diakrytycznych), gdy tabela nie ma ręcznego sortowania; wskaźnik pokazuje „· by relevance”. Dotyczy co najwyżej 20000 wierszy; powyżej tego limitu pozostaje dawne wyszukiwanie dosłowne.
- **„Dane osobowe”**: lokalnie skanuje widoczne komórki (e-mail, telefon, IBAN, CNP, karta, IP, sekrety; opcjonalnie imiona/adresy, z wieloma fałszywymi trafieniami), wyświetla tabelę dopasowań i eksportuje CSV z zamaskowanymi wartościami (pełna lub częściowa zamiana). Wyniki mają charakter orientacyjny: brak dopasowania nie gwarantuje, że dane nie zawierają danych osobowych.
- Dołączone są wspólne moduły „fff-kit” (wersja w stopce otwiera okno przejrzystości); aplikacja nie korzysta z żadnego magazynu, więc okno kopii zapasowej nie ma czego zapisywać.
- Nowe teksty są w 7 językach interfejsu; **tłumaczenia nie zostały sprawdzone przez rodzimych użytkowników języka.**

## Podręcznik użytkownika

1. Wybierz język z menu języków.
2. W sekcji „New data” przeciągnij plik CSV/TSV/JSON, naciśnij „Choose file” lub „Paste data” (następnie „Load”); ewentualnie wybierz demonstracyjny zbiór danych.
3. W karcie Tabela sortujesz, klikając nagłówek; „+ Add” w sekcji Filtry dodaje warunek (Enter zatwierdza).
4. W sekcji „Data tools” możesz usunąć duplikaty, przyciąć białe znaki, utworzyć „+ Computed column” lub zmienić kolejność/ukryć kolumny.
5. W Wykresach wybierasz typ, osie X i Y oraz agregację, a następnie opcjonalnie regresję lub przedziały; pobierasz przyciskami „⬇ SVG” / „⬇ PNG”.
6. W Tabeli przestawnej wybierasz wiersze, kolumny, wartość i agregację, a następnie „Export CSV”.
7. W Korelacjach wybierasz metodę (Pearson lub Spearman).
8. „Save session” zachowuje Twoją pracę w pliku, który wznawiasz przyciskiem „Load session”.
9. Esc zamyka otwarte panele (formularz kolumny, obszar wklejania, okno „About”).

## Prywatność i sieć

- Aplikacja nie używa `localStorage`, `sessionStorage` ani IndexedDB i nie wykonuje żadnych żądań sieciowych (bez `fetch`, CDN ani zewnętrznych skryptów). Wczytane dane są przetwarzane w pamięci i znikają po przeładowaniu, z wyjątkiem tego, co zapiszesz przez eksporty.
- Zawiera wyłącznie odnośniki, otwierane po kliknięciu, do Buy Me a Coffee i chiuta.github.io.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce; nie potrzebuje internetu.

## Historia / Dziennik zmian

### 8.2.0 — 27.10.2026
- Import starego Excela `.xls` (BIFF8) i Parquet (tabele płaskie; bez kompresji/Snappy/GZIP; PLAIN/słownikowe) za pomocą ręcznie napisanych czytników, bez biblioteki; czytelne komunikaty o tym, czego nie odczytuje. Testy: `tests/xls-parquet.test.mjs` (38 sprawdzeń, próbki wykonane w LibreOffice i pyarrow). Eksport wykresów do SVG/PNG już istniał.

### 8.1.0 — 27.10.2026
- Import z Excela (`.xlsx`/`.xlsm`, pierwszy widoczny arkusz) ze zwięzłym czytnikiem bez zależności.
- Test wydajności `tests/perf.test.mjs` z orientacyjnymi liczbami w README; szybka ścieżka w parsowaniu liczb.
- Niezrobione: Parquet (planowane), Web Worker / strumieniowanie (planowane), stary `.xls`.
- Już istniejące: eksport wykresów do SVG/PNG. Nowy test: `tests/xlsx.test.mjs`.

### 8.0.0 — 26.10.2026

- **Powtarzalny notatnik** (nowa karta „Notebook”): każdy filtr, „Remove duplicates”, „Trim whitespace”, kolumna obliczana, zmiana typu, ukrycie/zmiana kolejności kolumn, sortowanie i tabela przestawna są rejestrowane jako krok. Kroki można wyłączać, zmieniać ich kolejność, edytować (wartość filtru, formuła) i usuwać, z natychmiastowym ponownym uruchomieniem na wczytanych danych.
- **Apply to another file…**: kroki są ponownie uruchamiane na innym pliku CSV/TSV/JSON (kolumny są dopasowywane według nazwy; kroki, które nie mają zastosowania, są pomijane i wyjaśniane). **Eksport/import notatnika `.json`** (bez danych), **eksport skryptu JS** (Node 18+, bez zależności: zawiera własne funkcje aplikacji, więc daje to samo CSV; tabela przestawna trafia do drugiego CSV) oraz **eksport SQL** (łańcuch CTE, PostgreSQL/standard; formuły bez odpowiednika w SQL są oznaczone TODO).
- Poprawki: eksporty CSV z aplikacji zaczynały się od `BOM` i przecinka (pusta początkowa kolumna nagłówka); teraz tylko `BOM`. „Remove duplicates” utrzymuje teraz zgodność surowego źródła (zmiana typu kolumny po deduplikacji dawała błędne wartości).
- Ograniczenia: brak złączeń między plikami; tekst wczytanego pliku pozostaje w pamięci strony na potrzeby ponownych uruchomień (nie jest zapisywany).

- 7.3.5 — 22.10.2026: fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu
- 7.3.4 — 22.10.2026: fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem
- 7.3.2 — 22.10.2026: **poprawka**: demonstracyjne zbiory danych, przykładowe znaczniki, przykład wklejania, liczniki pustych wierszy/kolumn i etykiety selektora języka podążają teraz za wybranym językiem.
- 7.3.1 — 22.10.2026: **poprawka**: tytuł strony podąża teraz za wybranym językiem.
### 7.3.3 — 22.10.2026
- Wskaźnik „Data in memory” obok informacji o pliku (rozmiar wczytanego tekstu; pamięć JS karty w podpowiedzi, gdy przeglądarka ją raportuje), ostrzeżenie dla plików powyżej 50 MB oraz komunikat, gdy odczyt pliku się nie powiedzie.
- Urządzenia mobilne: brak tekstu poniżej 12 px i cele dotykowe co najmniej 24 px (WCAG 2.5.8).

### 7.2.0 — 14 października 2026
- Wyszukiwanie w tabeli według trafności (FFF.search), z zachowaniem sortowania ręcznego.
- „Dane osobowe”: lokalne skanowanie i eksport zamaskowanego CSV (FFF.pii).
- Wspólne moduły core, label, bundle, search, pii; nowe testy: `tests/fff-r8.test.mjs`.

### 7.1.4 — 12 października 2026
- Wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (stopka).

### 7.1.3 — 11 października 2026
- Demonstracyjny zbiór Iris zawiera teraz klasyczne 150 wierszy (wcześniej 20).
- Sortowanie jest uruchamiane kliknięciem w dowolne miejsce komórki nagłówka (nie tylko w nazwę), ma `aria-sort` i działa z klawiatury; selektor typu nie sortuje.
- Poprawka skośności: skorygowany wzór używa teraz w standaryzacji odchylenia standardowego populacji (sprawdzone ze scipy `skew(bias=False)`).
- Odchylenie standardowe jest oznaczone „(n−1)” (z próby) we wszystkich 7 językach.
- CSP: `connect-src 'none'` (aplikacja w ogóle nie wykonuje żądań sieciowych).

### 7.1.2 — 11 października 2026
- Bezpieczeństwo: kolumna obliczana używa własnego interpretera wyrażeń (bez `eval`/`new Function`); CSP nie zawiera już `'unsafe-eval'` ani `'unsafe-inline'` dla skryptów (script-src według skrótu SHA-256), a `worker-src` to `'none'`. Zachowanie istniejących formuł jest identyczne (sprawdzone na 25 wyrażeniach).
- Formuły: nowe funkcje `floor`, `ceil`, `exp`, `log10`, `sin`, `cos`, stała `pi` i operator trójargumentowy `a>b?x:y`, z zaktualizowaną podpowiedzią we wszystkich 7 językach.
- Dostępność: karty są teraz obsługiwane z klawiatury (Tab, strzałki, Home/End, Enter/spacja), z rolami ARIA `tablist`/`tab`/`tabpanel`.
- Drukowanie: styl wydruku zachowujący tylko aktywny panel.

### 7.1.1 — 11 października 2026
- Dostępność: nagłówek h1, obszar główny (main), etykiety dla selektora języka i przycisku motywu, region statusu dla powiadomień; kontrola axe bez naruszeń.
- Karta Korelacje: legenda objaśniająca i najsilniejsza para kolumn, we wszystkich 7 językach.
- Wersja zaktualizowana do v7.1.1.

## Licencja

MIT — zobacz plik LICENSE

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf
