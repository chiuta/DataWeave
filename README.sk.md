# DataWeave

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 8.4.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Dielňa na vizualizáciu a analýzu tabuľkových údajov priamo v prehliadači.

**Živá aplikácia:** https://chiuta.github.io/DataWeave/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

DataWeave je HTML aplikácia v jedinom súbore na skúmanie súborov CSV, TSV, JSON a Excel (.xlsx): tabuľka, štatistiky, grafy, kontingenčná tabuľka a korelácie. Je určená, ako to uvádza samotná aplikácia, novinárom, výskumníkom a učiteľom; vaše údaje zostávajú vo vašom zariadení.

## Funkcie

- Načítanie presunutím súboru, tlačidlami „Vybrať súbor“ alebo „Vložiť údaje“ (CSV, TSV, JSON); tri ukážkové súbory údajov: Iris (kvety, klasických 150 riadkov), Európske mestá, Mesačné predaje.
- Karty Tabuľka (zoradenie kliknutím kamkoľvek na bunku hlavičky alebo Enter/medzerník na názve), Štatistiky, Grafy, Kontingenčná tabuľka, Korelácie.
- Viacnásobné filtre („+ Pridať“, „Vymazať všetko“).
- Nástroje na údaje: odstránenie duplicít, orezanie medzier, vypočítavaný stĺpec, zmena poradia a skrytie stĺpcov.
- Grafy: stĺpcový, čiarový, bodový, histogram, krabicový graf, teplotná mapa, koláčový; agregácie (súčet, priemer, medián, počet, minimum, maximum, smerodajná odchýlka), farba podľa stĺpca, Top-N, horizontálny, popisky hodnôt, skladaný.
- Regresia (lineárna, logaritmická, exponenciálna, mocninová, polynomická 2. a 3. stupňa), intervaly spoľahlivosti a predikcie (90/95/99 %), normálna krivka, priemer/medián, kĺzavý priemer.
- Kontingenčná tabuľka s riadkami, voliteľnými stĺpcami, hodnotou a agregáciou; export do CSV.
- Pearsonove alebo Spearmanove korelácie s exportom do SVG/PNG.
- „Uložiť reláciu“ / „Načítať reláciu“; export štatistík, JSON, CSV; grafy ako SVG alebo PNG.
- Vypočítavaný stĺpec s aritmetickými operátormi, porovnaniami, ternárnym operátorom a funkciami (sqrt, log, log10, abs, round, floor, ceil, min, max, pow, exp, sin, cos, pi), vyhodnocovaný bez `eval`.
- Svetlá/tmavá téma (tlačidlo ☾) a rozhranie v 7 jazykoch: English, Română, Français, Italiano, Español, Português, Deutsch.
- **Import z Excelu, `.xlsx` / `.xlsm` (8.1.0):** presuňte alebo vyberte zošit; číta sa prvý *viditeľný* hárok, vzorce zobrazujú poslednú vypočítanú hodnotu, dátumy sa rozpoznávajú podľa štýlov buniek. Číta sa celé v prehliadači kompaktným čítačom (ZIP cez `DecompressionStream`, XML cez `DOMParser`); bez knižnice, bez siete. Súbory chránené heslom nie sú podporované.
- **Starý Excel `.xls` (Excel 97-2003, BIFF8) (8.2.0):** číta sa ručne napísaným čítačom OLE2/BIFF8 (prvý viditeľný hárok, text, čísla, RK, logické hodnoty, vyrovnávacie hodnoty vzorcov, dátumy z formátov čísel, systémy 1900/1904). **Nečítajú sa:** súbory šifrované heslom (jasná správa), súbory BIFF2-5 (Excel 95 a staršie; jasná správa), hárky makier/grafov. Testované iba so súbormi vytvorenými v LibreOffice (filter `MS Excel 97`), **nie so súbormi zapísanými samotným Microsoft Excelom**; prípady šifrovania/BIFF5 sú simulované úpravou jedného bajtu (iba detekcia).
- **Parquet `.parquet` (8.2.0):** ploché tabuľky (bez zoznamov/máp/štruktúr), dátové stránky v1 a v2, kódovania PLAIN, slovníkové a RLE (pre logické hodnoty), kompresia **bez kompresie, SNAPPY a GZIP**. Typy: logické, int32/int64 (presne, cez BigInt), float/double, text, dátum, časová pečiatka (ms/µs/ns, zobrazená v UTC), decimal, INT96. **Nečítajú sa (jasná správa):** kompresia ZSTD/LZ4/BROTLI/LZO, kódovania DELTA_* a BYTE_STREAM_SPLIT, vnorené stĺpce, šifrované súbory. Testované so súbormi zapísanými pyarrow 26 (nie s výstupom zo Spark/DuckDB/Hive); celý súbor sa číta do pamäte (bez streamovania).
- **Test výkonu (8.1.0):** `tests/perf.test.mjs` generuje na stránke syntetické súbory CSV (8 stĺpcov) a meria načítanie a prepínanie kariet. Orientačný beh na zdieľanom kontajneri s 2 vCPU pri veľmi vysokom zaťažení (priemerné zaťaženie ≈ 37, preto ide o horné hranice; zopakujte na svojom počítači): 50 000 riadkov (2,4 MB) ≈ 7 s na načítanie; 200 000 riadkov (9,8 MB) ≈ 15 s; 500 000 riadkov (24,9 MB) ≈ 32 s, s pamäťou JS okolo 290 MB; karty Štatistiky a Korelácie rastú približne lineárne s počtom riadkov. **Analýza a zisťovanie typov prebiehajú v hlavnom vlákne (zatiaľ bez Web Worker a streamovania - plánované)**, preto stránka nereaguje, kým sa načítava veľký súbor.
- Rýchla cesta pri analýze čísel (rovnaké výsledky, overené testom na 9 000 reťazcoch) a poznámka o `.xlsx` v oblasti na presúvanie.
- Export grafov do SVG/PNG už existoval („⬇ SVG“ / „⬇ PNG“).

## Nové funkcie (7.2.0)

- **Vyhľadávanie v tabuľke podľa relevancie** (BM25, tolerancia preklepov, diakritika sa ignoruje), keď tabuľka nemá ručné zoradenie; ukazovateľ zobrazuje „· podľa relevancie“. Uplatňuje sa najviac na 20000 riadkov; nad týmto limitom zostáva pôvodné doslovné vyhľadávanie.
- **„Osobné údaje“**: lokálne prehľadá viditeľné bunky (e-mail, telefón, IBAN, CNP, karta, IP, tajné údaje; voliteľne mená/adresy, s mnohými falošnými nálezmi), zobrazí tabuľku nálezov a exportuje CSV s maskovanými hodnotami (úplná alebo čiastočná náhrada). Výsledky sú orientačné: neprítomnosť nálezu nezaručuje, že údaje neobsahujú osobné informácie.
- Zahrnuté sú spoločné moduly „fff-kit“ (verzia v päte otvorí dialóg o transparentnosti); aplikácia nepoužíva úložisko, takže dialóg zálohy nemá čo uložiť.
- Nové texty sú v 7 jazykoch rozhrania; **preklady neskontrolovali rodení hovoriaci.**

## Používateľská príručka

1. Vyberte jazyk v ponuke jazykov.
2. V časti „Nové údaje“ presuňte súbor CSV/TSV/JSON, stlačte „Vybrať súbor“ alebo „Vložiť údaje“ (potom „Načítať“); alebo vyberte ukážkový súbor údajov.
3. Na karte Tabuľka zoraďujete kliknutím na hlavičku; „+ Pridať“ v časti Filtre pridá podmienku (Enter potvrdí).
4. V časti „Nástroje na údaje“ môžete odstrániť duplicity, orezať medzery, vytvoriť „+ Vypočítavaný stĺpec“ alebo zmeniť poradie/skryť stĺpce.
5. V Grafoch vyberiete typ, osi X a Y a agregáciu, potom voliteľne regresiu alebo intervaly; stiahnete cez „⬇ SVG“ / „⬇ PNG“.
6. V Kontingenčnej tabuľke vyberiete riadky, stĺpce, hodnotu a agregáciu, potom „Exportovať CSV“.
7. V Koreláciách vyberiete metódu (Pearson alebo Spearman).
8. „Uložiť reláciu“ uchová vašu prácu v súbore, v ktorej pokračujete cez „Načítať reláciu“.
9. Esc zatvorí otvorené panely (formulár stĺpca, oblasť vkladania, okno „O aplikácii“).

## Súkromie a sieť

- Aplikácia nepoužíva `localStorage`, `sessionStorage` ani IndexedDB a nevykonáva žiadne sieťové požiadavky (žiadne `fetch`, CDN ani externé skripty). Načítané údaje sa spracúvajú v pamäti a po opätovnom načítaní zmiznú, okrem toho, čo uložíte exportmi.
- Obsahuje iba odkazy, otvárané kliknutím, na Buy Me a Coffee a chiuta.github.io.

## Lokálne spustenie / offline

Stiahnite `index.html` a otvorte ho v prehliadači; internet nie je potrebný.

## História / Zoznam zmien

### 8.2.0 — 2026-10-27
- Import starého Excelu `.xls` (BIFF8) a Parquet (ploché tabuľky; bez kompresie/Snappy/GZIP; PLAIN/slovníkové) ručne napísanými čítačmi, bez knižnice; jasné správy o tom, čo sa nečíta. Testy: `tests/xls-parquet.test.mjs` (38 kontrol, vzorky vytvorené pomocou LibreOffice a pyarrow). Export grafov do SVG/PNG už existoval.

### 8.1.0 — 2026-10-27
- Import z Excelu (`.xlsx`/`.xlsm`, prvý viditeľný hárok) kompaktným čítačom bez závislostí.
- Test výkonu `tests/perf.test.mjs` s orientačnými číslami v README; rýchla cesta pri analýze čísel.
- Nespravené: Parquet (plánované), Web Worker / streamovanie (plánované), starý `.xls`.
- Už existovalo: export grafov do SVG/PNG. Nový test: `tests/xlsx.test.mjs`.

### 8.0.0 — 2026-10-26

- **Reprodukovateľný zápisník** (nová karta „Zápisník“): každý filter, „Odstrániť duplicity“, „Orezať medzery“, vypočítavaný stĺpec, zmena typu, skrytie/zmena poradia stĺpcov, zoradenie a kontingenčná tabuľka sa zaznamenáva ako krok. Kroky sa dajú vypnúť, preusporiadať, upraviť (hodnota filtra, vzorec) a odstrániť, s okamžitým opätovným spustením na načítaných údajoch.
- **Použiť na iný súbor…**: kroky sa znovu spustia na inom CSV/TSV/JSON (stĺpce sa priraďujú podľa názvu; nepoužiteľné kroky sa preskočia a vysvetlia). **Export/import zápisníka do `.json`** (bez údajov), **export skriptu JS** (Node 18+, bez závislostí: vkladá vlastné funkcie aplikácie, takže vytvorí rovnaké CSV; kontingenčná tabuľka ide do druhého CSV) a **export SQL** (reťazec CTE, PostgreSQL/štandard; vzorce bez ekvivalentu v SQL sú označené TODO).
- Opravy: exporty CSV aplikácie začínali znakom `BOM` a čiarkou (prázdny úvodný stĺpec hlavičky); teraz iba `BOM`. „Odstrániť duplicity“ teraz udržiava zdrojové údaje zarovnané (zmena typu stĺpca po odstránení duplicít dávala nesprávne hodnoty).
- Obmedzenia: žiadne spájanie medzi súbormi; text načítaného súboru zostáva v pamäti stránky na opätovné spustenia (neukladá sa).

- 7.3.5 — 2026-10-22: fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu
- 7.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu
- 7.3.2 — 2026-10-22: **oprava**: ukážkové súbory údajov, vzorové čipy, príklad vkladania, počítadlá prázdnych riadkov/stĺpcov a popisky výberu jazyka teraz sledujú zvolený jazyk.
- 7.3.1 — 2026-10-22: **oprava**: názov stránky teraz sleduje zvolený jazyk.
### 7.3.3 — 2026-10-22
- Ukazovateľ „Údaje v pamäti“ vedľa informácií o súbore (veľkosť načítaného textu; pamäť JS karty v bublinovej nápovede, ak ju prehliadač hlási), upozornenie pre súbory nad 50 MB a správa, ak čítanie súboru zlyhá.
- Mobil: žiadny text pod 12 px a dotykové plochy aspoň 24 px (WCAG 2.5.8).

### 7.2.0 — 14. októbra 2026
- Vyhľadávanie v tabuľke podľa relevancie (FFF.search) so zachovaním ručného zoradenia.
- „Osobné údaje“: lokálne skenovanie a export maskovaného CSV (FFF.pii).
- Spoločné moduly core, label, bundle, search, pii; nové testy: `tests/fff-r8.test.mjs`.

### 7.1.4 — 12. októbra 2026
- Verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (päta).

### 7.1.3 — 11. októbra 2026
- Ukážkový súbor Iris teraz obsahuje klasických 150 riadkov (predtým 20).
- Zoradenie sa spúšťa kliknutím kamkoľvek na bunku hlavičky (nielen na názov), má `aria-sort` a funguje z klávesnice; výber typu nezoraďuje.
- Oprava šikmosti: upravený vzorec teraz pri štandardizácii používa smerodajnú odchýlku populácie (overené voči scipy `skew(bias=False)`).
- Smerodajná odchýlka je vo všetkých 7 jazykoch označená „(n−1)“ (výberová).
- CSP: `connect-src 'none'` (aplikácia nevykonáva vôbec žiadne sieťové požiadavky).

### 7.1.2 — 11. októbra 2026
- Bezpečnosť: vypočítavaný stĺpec používa vlastný vyhodnocovač výrazov (bez `eval`/`new Function`); CSP už neobsahuje `'unsafe-eval'` a `'unsafe-inline'` pre skripty (script-src podľa SHA-256 hashu) a `worker-src` je `'none'`. Správanie existujúcich vzorcov je rovnaké (overené na 25 výrazoch).
- Vzorce: nové funkcie `floor`, `ceil`, `exp`, `log10`, `sin`, `cos`, konštanta `pi` a ternárny operátor `a>b?x:y`, s aktualizovanou nápovedou vo všetkých 7 jazykoch.
- Prístupnosť: karty sa teraz dajú ovládať z klávesnice (Tab, šípky, Home/End, Enter/medzerník), s rolami ARIA `tablist`/`tab`/`tabpanel`.
- Tlač: štýl tlače, ktorý ponechá iba aktívny panel.

### 7.1.1 — 11. októbra 2026
- Prístupnosť: nadpis h1, hlavná oblasť (main), popisky pre výber jazyka a tlačidlo témy, stavová oblasť pre oznámenia; kontrola axe bez porušení.
- Karta Korelácie: vysvetľujúca legenda a najsilnejšia dvojica stĺpcov, vo všetkých 7 jazykoch.
- Verzia aktualizovaná na v7.1.1.

## Licencia

MIT — pozri súbor LICENSE

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf
