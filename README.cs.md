# DataWeave

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 8.4.3 · **Poslední aktualizace:** 22. 11. 2026

**Stav:** stabilní · **Offline:** plně

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Dílna pro vizualizaci a analýzu tabulkových dat přímo v prohlížeči.

**Živá aplikace:** https://chiuta.github.io/DataWeave/

![Snímek obrazovky](screenshot.en.png)

## Co to je

DataWeave je jednosouborová aplikace HTML pro prozkoumávání souborů CSV, TSV, JSON a Excel (.xlsx): tabulka, statistiky, grafy, kontingenční tabulka a korelace. Je navržena, jak sama aplikace uvádí, pro novináře, výzkumníky a učitele; vaše data zůstávají na vašem zařízení.

## Funkce

- Načítání přetažením souboru, tlačítkem „Choose file“ nebo „Paste data“ (CSV, TSV, JSON); tři ukázkové datové sady: Iris (květiny, klasických 150 řádků), European Cities, Monthly Sales.
- Karty Tabulka (řazení kliknutím kamkoli na buňku záhlaví nebo klávesou Enter/mezerník na názvu), Statistiky, Grafy, Kontingenční tabulka, Korelace.
- Více filtrů („+ Add“, „Clear all“).
- Nástroje pro data: odstranění duplicit, ořezání mezer, vypočítaný sloupec, změna pořadí a skrývání sloupců.
- Grafy: sloupcový, čárový, bodový, histogram, krabicový graf, teplotní mapa, koláčový; agregace (součet, průměr, medián, počet, minimum, maximum, směrodatná odchylka), barva podle sloupce, Top-N, vodorovný, popisky hodnot, skládaný.
- Regrese (lineární, logaritmická, exponenciální, mocninná, polynomiální 2. a 3. stupně), intervaly spolehlivosti a predikce (90/95/99 %), normální křivka, průměr/medián, klouzavý průměr.
- Kontingenční tabulka s řádky, volitelnými sloupci, hodnotou a agregací; export do CSV.
- Pearsonovy nebo Spearmanovy korelace, s exportem do SVG/PNG.
- „Save session“ / „Load session“; export statistik, JSON, CSV; grafy jako SVG nebo PNG.
- Vypočítaný sloupec s aritmetickými operátory, porovnáními, ternárním operátorem a funkcemi (sqrt, log, log10, abs, round, floor, ceil, min, max, pow, exp, sin, cos, pi), vyhodnocovaný bez `eval`.
- Světlý/tmavý motiv (tlačítko ☾) a rozhraní v 7 jazycích: English, Română, Français, Italiano, Español, Português, Deutsch.
- **Import z Excelu, `.xlsx` / `.xlsm` (8.1.0):** přetáhněte nebo vyberte sešit; načte se první *viditelný* list, vzorce zobrazují svou poslední vypočtenou hodnotu, data se rozpoznávají podle stylů buněk. Čte se celé v prohlížeči kompaktní čtečkou (ZIP přes `DecompressionStream`, XML přes `DOMParser`); bez knihovny, bez sítě. Soubory chráněné heslem nejsou podporovány.
- **Starý Excel `.xls` (Excel 97-2003, BIFF8) (8.2.0):** čte ručně napsaná čtečka OLE2/BIFF8 (první viditelný list, text, čísla, RK, logické hodnoty, uložené hodnoty vzorců, data z formátů čísel, systémy 1900/1904). **Nečte se:** soubory šifrované heslem (jasná zpráva), soubory BIFF2-5 (Excel 95 a starší; jasná zpráva), listy maker/grafů. Testováno pouze se soubory vytvořenými v LibreOffice (filtr `MS Excel 97`), **nikoli se soubory zapsanými samotným Microsoft Excelem**; případy šifrování/BIFF5 jsou simulovány úpravou jednoho bajtu (pouze detekce).
- **Parquet `.parquet` (8.2.0):** ploché tabulky (bez seznamů/map/struktur), datové stránky v1 a v2, kódování PLAIN, slovníkové a RLE (logické hodnoty), komprese **bez komprese, SNAPPY a GZIP**. Typy: logické hodnoty, int32/int64 (přesně, přes BigInt), float/double, text, datum, časové razítko (ms/µs/ns, zobrazené v UTC), decimal, INT96. **Nečte se (jasná zpráva):** komprese ZSTD/LZ4/BROTLI/LZO, kódování DELTA_* a BYTE_STREAM_SPLIT, vnořené sloupce, šifrované soubory. Testováno se soubory zapsanými pyarrow 26 (nikoli s výstupem ze Spark/DuckDB/Hive); celý soubor se načte do paměti (bez streamování).
- **Test výkonu (8.1.0):** `tests/perf.test.mjs` generuje v stránce syntetické soubory CSV (8 sloupců) a měří načítání a přepínání karet. Orientační běh na sdíleném kontejneru se 2 vCPU a velmi vysokým zatížením (průměrné zatížení ≈ 37, jde tedy o horní meze; zopakujte na svém počítači): 50 000 řádků (2,4 MB) ≈ 7 s načítání; 200 000 řádků (9,8 MB) ≈ 15 s; 500 000 řádků (24,9 MB) ≈ 32 s, s pamětí JS kolem 290 MB; karty Statistiky a Korelace rostou zhruba lineárně s počtem řádků. **Parsování a odvozování typů běží v hlavním vlákně (zatím bez Web Workeru nebo streamování - plánováno)**, takže stránka při načítání velkého souboru nereaguje.
- Rychlá cesta při parsování čísel (shodné výsledky, ověřeno testem na 9 000 řetězcích) a poznámka o `.xlsx` v oblasti pro přetažení.
- Export grafů do SVG/PNG už existoval („⬇ SVG“ / „⬇ PNG“).

## Nové funkce (7.2.0)

- **Hledání v tabulce podle relevance** (BM25, tolerance překlepů, diakritika ignorována), když tabulka nemá ruční řazení; ukazatel zobrazuje „· by relevance“. Platí nejvýše pro 20000 řádků; nad tímto limitem zůstává původní doslovné hledání.
- **„Osobní údaje“**: lokálně prohledá viditelné buňky (e-mail, telefon, IBAN, CNP, karta, IP, tajné údaje; volitelně jména/adresy, s mnoha falešnými poplachy), zobrazí tabulku shod a exportuje CSV s maskovanými hodnotami (úplná nebo částečná náhrada). Výsledky jsou orientační: absence shody nezaručuje, že data neobsahují osobní údaje.
- Jsou zahrnuty sdílené moduly „fff-kit“ (verze v zápatí otevře dialog transparentnosti); aplikace nepoužívá žádné úložiště, takže dialog zálohování nemá co uložit.
- Nové texty jsou v 7 jazycích rozhraní; **překlady nebyly zkontrolovány rodilými mluvčími.**

## Uživatelská příručka

1. Vyberte jazyk v nabídce jazyků.
2. V části „New data“ přetáhněte soubor CSV/TSV/JSON, stiskněte „Choose file“ nebo „Paste data“ (poté „Load“); případně vyberte ukázkovou datovou sadu.
3. Na kartě Tabulka řadíte kliknutím na záhlaví; „+ Add“ pod Filtry přidá podmínku (potvrzuje se klávesou Enter).
4. V části „Data tools“ můžete odstranit duplicity, ořezat mezery, vytvořit „+ Computed column“ nebo změnit pořadí/skrýt sloupce.
5. V Grafech zvolíte typ, osy X a Y a agregaci, poté volitelně regresi nebo intervaly; stáhnete pomocí „⬇ SVG“ / „⬇ PNG“.
6. V Kontingenční tabulce zvolíte řádky, sloupce, hodnotu a agregaci, poté „Export CSV“.
7. V Korelacích zvolíte metodu (Pearson nebo Spearman).
8. „Save session“ uloží vaši práci do souboru, ve které pokračujete pomocí „Load session“.
9. Esc zavře otevřené panely (formulář sloupce, oblast pro vložení, okno „About“).

## Soukromí a síť

- Aplikace nepoužívá `localStorage`, `sessionStorage` ani IndexedDB a nevytváří žádné síťové požadavky (žádný `fetch`, CDN ani externí skripty). Načtená data se zpracovávají v paměti a po opětovném načtení stránky zmizí, kromě toho, co uložíte exporty.
- Obsahuje pouze odkazy, otevírané po kliknutí, na Buy Me a Coffee a chiuta.github.io.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; internet nepotřebuje.

## Historie / Seznam změn

### 8.2.0 — 27. 10. 2026
- Import starého Excelu `.xls` (BIFF8) a Parquet (ploché tabulky; bez komprese/Snappy/GZIP; PLAIN/slovníkové) ručně napsanými čtečkami, bez knihovny; jasné zprávy o tom, co se nečte. Testy: `tests/xls-parquet.test.mjs` (38 kontrol, vzorky vytvořené v LibreOffice a pyarrow). Export grafů do SVG/PNG už existoval.

### 8.1.0 — 27. 10. 2026
- Import z Excelu (`.xlsx`/`.xlsm`, první viditelný list) s kompaktní čtečkou bez závislostí.
- Test výkonu `tests/perf.test.mjs` s orientačními čísly v README; rychlá cesta při parsování čísel.
- Nehotovo: Parquet (plánováno), Web Worker / streamování (plánováno), starý `.xls`.
- Již existuje: export grafů do SVG/PNG. Nový test: `tests/xlsx.test.mjs`.

### 8.0.0 — 26. 10. 2026

- **Reprodukovatelný notebook** (nová karta „Notebook“): každý filtr, „Remove duplicates“, „Trim whitespace“, vypočítaný sloupec, změna typu, skrytí/změna pořadí sloupců, řazení a kontingenční tabulka se zaznamenává jako krok. Kroky lze zakázat, přeuspořádat, upravit (hodnota filtru, vzorec) a smazat, s okamžitým novým spuštěním nad načtenými daty.
- **Apply to another file…**: kroky se znovu spustí nad jiným souborem CSV/TSV/JSON (sloupce se párují podle názvu; kroky, které nelze použít, se přeskočí a vysvětlí). **Export/import notebooku `.json`** (bez dat), **export skriptu JS** (Node 18+, bez závislostí: obsahuje vlastní funkce aplikace, takže vytváří stejné CSV; kontingenční tabulka jde do druhého CSV) a **export SQL** (řetězec CTE, PostgreSQL/standard; vzorce bez ekvivalentu v SQL jsou označeny TODO).
- Opravy: exporty CSV z aplikace začínaly `BOM` plus čárkou (prázdný úvodní sloupec záhlaví); nyní jen `BOM`. „Remove duplicates“ nyní udržuje původní zdroj zarovnaný (změna typu sloupce po odstranění duplicit dávala chybné hodnoty).
- Omezení: žádná spojení mezi soubory; text načteného souboru zůstává v paměti stránky pro opětovná spuštění (neukládá se).

- 7.3.5 — 22. 10. 2026: fff-kit 1.1.4: dotykové cíle a minimální velikost textu
- 7.3.4 — 22. 10. 2026: fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu
- 7.3.2 — 22. 10. 2026: **oprava**: ukázkové datové sady, ukázkové čipy, příklad vložení, počítadla prázdných řádků/sloupců a popisky výběru jazyka nyní následují zvolený jazyk.
- 7.3.1 — 22. 10. 2026: **oprava**: titulek stránky nyní následuje zvolený jazyk.
### 7.3.3 — 22. 10. 2026
- Ukazatel „Data in memory“ vedle informací o souboru (velikost načteného textu; paměť JS karty v bublinové nápovědě, pokud ji prohlížeč hlásí), upozornění u souborů přes 50 MB a zpráva při selhání čtení souboru.
- Mobilní zařízení: žádný text pod 12 px a dotykové cíle alespoň 24 px (WCAG 2.5.8).

### 7.2.0 — 14. října 2026
- Hledání v tabulce podle relevance (FFF.search) při zachování ručního řazení.
- „Osobní údaje“: lokální prohledání a export maskovaného CSV (FFF.pii).
- Sdílené moduly core, label, bundle, search, pii; nové testy: `tests/fff-r8.test.mjs`.

### 7.1.4 — 12. října 2026
- Verze a datum poslední aktualizace se zobrazují v aplikaci (zápatí).

### 7.1.3 — 11. října 2026
- Ukázková datová sada Iris nyní obsahuje klasických 150 řádků (dříve 20).
- Řazení se spouští kliknutím kamkoli na buňku záhlaví (nejen na název), má `aria-sort` a funguje z klávesnice; volič typu neřadí.
- Oprava šikmosti: upravený vzorec nyní při standardizaci používá směrodatnou odchylku základního souboru (ověřeno oproti scipy `skew(bias=False)`).
- Směrodatná odchylka je ve všech 7 jazycích označena „(n−1)“ (výběrová).
- CSP: `connect-src 'none'` (aplikace nevytváří vůbec žádné síťové požadavky).

### 7.1.2 — 11. října 2026
- Zabezpečení: vypočítaný sloupec používá vlastní vyhodnocovač výrazů (bez `eval`/`new Function`); CSP už neobsahuje `'unsafe-eval'` a `'unsafe-inline'` pro skripty (script-src podle hashe SHA-256) a `worker-src` je `'none'`. Chování stávajících vzorců je shodné (ověřeno na 25 výrazech).
- Vzorce: nové funkce `floor`, `ceil`, `exp`, `log10`, `sin`, `cos`, konstanta `pi` a ternární operátor `a>b?x:y`, s aktualizovanou nápovědou ve všech 7 jazycích.
- Přístupnost: karty lze nyní ovládat klávesnicí (Tab, šipky, Home/End, Enter/mezerník), s rolemi ARIA `tablist`/`tab`/`tabpanel`.
- Tisk: tiskový styl, který ponechá pouze aktivní panel.

### 7.1.1 — 11. října 2026
- Přístupnost: nadpis h1, hlavní oblast (main), popisky pro výběr jazyka a tlačítko motivu, stavová oblast pro oznámení; kontrola axe bez porušení.
- Karta Korelace: vysvětlující legenda a nejsilnější dvojice sloupců, ve všech 7 jazycích.
- Verze aktualizována na v7.1.1.

## Licence

MIT — viz soubor LICENSE

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf
