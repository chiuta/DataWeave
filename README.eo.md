# DataWeave

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 8.4.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** plene

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Laborejo por bildigi kaj analizi tabelajn datumojn, rekte en la retumilo.

**Viva apo:** https://chiuta.github.io/DataWeave/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

DataWeave estas unudosiera HTML-aplikaĵo por esplori CSV-, TSV-, JSON- kaj Excel-dosierojn (.xlsx): tabelo, statistiko, diagramoj, pivota tabelo kaj korelacioj. Ĝi estas destinita, kiel la apo mem diras, al ĵurnalistoj, esploristoj kaj instruistoj; viaj datumoj restas en via aparato.

## Funkcioj

- Ŝargado per ŝovo de dosiero, "Elekti dosieron" aŭ "Alglui datumojn" (CSV, TSV, JSON); tri demonstraj datumaroj: Iriso (floroj, la klasikaj 150 vicoj), Eŭropaj urboj, Monataj vendoj.
- La langetoj Tabelo (ordigo per klako ie ajn sur la kapa ĉelo aŭ Enter/Spaco sur la nomo), Statistiko, Diagramoj, Pivoto, Korelacioj.
- Multoblaj filtriloj ("+ Aldoni", "Vakigi ĉion").
- Datumaj iloj: forigo de duobloj, forigo de ĉirkaŭaj blankoj, kalkulita kolumno, reordigo kaj kaŝo de kolumnoj.
- Diagramoj: stangaj, liniaj, punktaj, histogramo, skatolo kun buŝharoj, varmomapo, cirkla; agregoj (sumo, meznombro, mediano, kalkulo, minimumo, maksimumo, norma devio), koloro laŭ kolumno, Top-N, horizontale, valoretikedoj, stakigite.
- Regreso (lineara, logaritma, eksponenta, potenca, polinoma de grado 2 kaj 3), konfidaj kaj prognozaj intervaloj (90/95/99%), normala kurbo, meznombro/mediano, moviĝanta mezumo.
- Pivoto kun vicoj, laŭvolaj kolumnoj, valoro kaj agrego; CSV-eksporto.
- Korelacioj laŭ Pearson aŭ Spearman, kun SVG/PNG-eksporto.
- "Konservi seancon" / "Ŝargi seancon"; eksporto de statistiko, JSON, CSV; diagramoj kiel SVG aŭ PNG.
- Kalkulita kolumno kun aritmetikaj operatoroj, komparoj, ternara operatoro kaj funkcioj (sqrt, log, log10, abs, round, floor, ceil, min, max, pow, exp, sin, cos, pi), taksata sen `eval`.
- Hela/malhela etoso (la butono ☾) kaj interfaco en 7 lingvoj: English, Română, Français, Italiano, Español, Português, Deutsch.
- **Importo de Excel, `.xlsx` / `.xlsm` (8.1.0):** ŝovu aŭ elektu laborlibron; la unua *videbla* folio estas legata, formuloj montras sian lastan kalkulitan valoron, datoj estas rekonataj laŭ la ĉelaj stiloj. Legata tute en la retumilo per kompakta legilo (ZIP per `DecompressionStream`, XML per `DOMParser`); neniu biblioteko, neniu reto. Pasvort-protektitaj dosieroj ne estas subtenataj.
- **Malnova Excel `.xls` (Excel 97-2003, BIFF8) (8.2.0):** legata per mane verkita legilo de OLE2/BIFF8 (unua videbla folio, teksto, nombroj, RK, bulea, konservitaj formulvaloroj, datoj laŭ la nombroformatoj, sistemoj 1900/1904). **Ne legataj:** pasvorte ĉifritaj dosieroj (klara mesaĝo), dosieroj BIFF2-5 (Excel 95 kaj pli malnovaj; klara mesaĝo), makroaj/diagramaj folioj. Testita nur per dosieroj produktitaj de LibreOffice (filtrilo `MS Excel 97`), **ne per dosieroj skribitaj de Microsoft Excel mem**; la ĉifritaj/BIFF5-kazoj estas simulitaj per redakto de unu bajto (nur detekto).
- **Parquet `.parquet` (8.2.0):** plataj tabeloj (sen listoj/mapoj/strukturoj), datumpaĝoj v1 kaj v2, kodadoj PLAIN, vortaro kaj RLE (bulea), densigo **nedensigita, SNAPPY kaj GZIP**. Specoj: bulea, int32/int64 (ĝuste, per BigInt), float/double, teksto, dato, tempomarko (ms/µs/ns, montrata en UTC), decimala, INT96. **Ne legataj (klara mesaĝo):** densigo ZSTD/LZ4/BROTLI/LZO, kodadoj DELTA_* kaj BYTE_STREAM_SPLIT, ingitaj kolumnoj, ĉifritaj dosieroj. Testita per dosieroj skribitaj de pyarrow 26 (ne per eligo de Spark/DuckDB/Hive); la tuta dosiero estas legata en memoron (sen fluado).
- **Rapidectesto (8.1.0):** `tests/perf.test.mjs` generas sintezajn CSV-ojn (8 kolumnoj) en la paĝo kaj mezuras ŝargadon kaj ŝanĝon de langetoj. Indika ruliĝo en komuna ujo kun 2 vCPU kaj tre alta ŝarĝo (ŝarĝmezumo ≈ 37, do tiuj estas supraj limoj; ripetu en via maŝino): 50 000 vicoj (2,4 MB) ≈ 7 s por ŝargi; 200 000 vicoj (9,8 MB) ≈ 15 s; 500 000 vicoj (24,9 MB) ≈ 32 s, kun JS-memoro ĉirkaŭ 290 MB; la langetoj Statistiko kaj Korelacioj kreskas proksimume lineare kun la vicoj. **Analizo kaj tipodeduko okazas en la ĉefa fadeno (ankoraŭ sen Web Worker aŭ fluado - planita)**, do la paĝo ne respondas dum ŝargado de granda dosiero.
- Rapida vojo en nombra analizo (identaj rezultoj, kontrolitaj per la testo sur 9 000 ĉenoj) kaj la noto pri `.xlsx` en la ŝov-zono.
- Diagrama eksporto kiel SVG/PNG jam ekzistis ("⬇ SVG" / "⬇ PNG").

## Novaj funkcioj (7.2.0)

- **Tabela serĉo laŭ pertineco** (BM25, toleremo de literumaj eraroj, diakritaĵoj ignorataj), kiam la tabelo ne havas manan ordigon; la indikilo montras "· laŭ pertineco". Ĝi aplikiĝas al maksimume 20000 vicoj; super tiu limo restas la malnova laŭlitera serĉo.
- **"Personaj datumoj"**: loke skanas la videblajn ĉelojn (retpoŝto, telefono, IBAN, CNP, karto, IP, sekretoj; laŭvole nomoj/adresoj, kun multaj falsaj pozitivoj), montras tabelon de la trafoj kaj eksportas CSV-on kun maskitaj valoroj (plena aŭ parta anstataŭigo). La rezultoj estas indikaj: la foresto de trafo ne garantias, ke la datumoj ne enhavas personajn informojn.
- La komunaj moduloj de "fff-kit" estas inkluditaj (la versio en la piedlinio malfermas la travidebleco-dialogon); la apo uzas neniun konservejon, do la rezerva dialogo havas nenion por konservi.
- La novaj tekstoj estas en la 7 interfacaj lingvoj; **la tradukoj ne estis kontrolitaj de denaskaj parolantoj.**

## Uzogvidilo

1. Elektu la lingvon el la lingva menuo.
2. Sub "Novaj datumoj" ŝovu CSV/TSV/JSON-dosieron, premu "Elekti dosieron" aŭ "Alglui datumojn" (poste "Ŝargi"); alternative, elektu demonstran datumaron.
3. En la langeto Tabelo vi ordigas per klako sur la kapo; "+ Aldoni" sub Filtriloj aldonas kondiĉon (Enter konfirmas).
4. Sub "Datumaj iloj" vi povas forigi duoblojn, forigi ĉirkaŭajn blankojn, krei "+ Kalkulitan kolumnon" aŭ reordigi/kaŝi kolumnojn.
5. En Diagramoj vi elektas la tipon, la aksojn X kaj Y kaj la agregon, poste laŭvole la regreson aŭ la intervalojn; elŝutu per "⬇ SVG" / "⬇ PNG".
6. En Pivoto vi elektas vicojn, kolumnojn, valoron kaj agregon, poste "Eksporti CSV".
7. En Korelacioj vi elektas la metodon (Pearson aŭ Spearman).
8. "Konservi seancon" gardas vian laboron en dosiero, kiun vi reprenas per "Ŝargi seancon".
9. Esc fermas la malfermitajn panelojn (kolumna formularo, alglua zono, la fenestro "Pri").

## Privateco kaj reto

- La apo ne uzas `localStorage`, `sessionStorage` nek IndexedDB kaj faras neniujn retajn petojn (neniu `fetch`, CDN aŭ eksteraj skriptoj). Ŝargitaj datumoj estas prilaborataj en memoro kaj malaperas je reŝargo, krom tio, kion vi konservas per eksportoj.
- Ĝi enhavas nur ligilojn, malfermatajn per klako, al Buy Me a Coffee kaj chiuta.github.io.

## Loka / senreta ruligo

Elŝutu `index.html` kaj malfermu ĝin en retumilo; ĝi ne bezonas interreton.

## Historio / Ŝanĝprotokolo

### 8.2.0 — 2026-10-27
- Importo de malnova Excel `.xls` (BIFF8) kaj Parquet (plataj tabeloj; nedensigita/Snappy/GZIP; PLAIN/vortaro) per mane verkitaj legiloj, sen biblioteko; klaraj mesaĝoj pri tio, kio ne estas legata. Testoj: `tests/xls-parquet.test.mjs` (38 kontroloj, fiksaĵoj faritaj per LibreOffice kaj pyarrow). Diagrama eksporto al SVG/PNG jam ekzistis.

### 8.1.0 — 2026-10-27
- Importo de Excel (`.xlsx`/`.xlsm`, unua videbla folio) per kompakta legilo sen dependecoj.
- Rapidectesto `tests/perf.test.mjs` kun indikaj nombroj en la README; rapida vojo en nombra analizo.
- Ne farita: Parquet (planita), Web Worker / fluado (planita), malnova `.xls`.
- Jam ĉeestis: diagrama eksporto al SVG/PNG. Nova testo: `tests/xlsx.test.mjs`.

### 8.0.0 — 2026-10-26

- **Reprodukebla kajero** (nova langeto "Kajero"): ĉiu filtrilo, "Forigi duoblojn", "Forigi ĉirkaŭajn blankojn", kalkulita kolumno, tipŝanĝo, kaŝo/reordigo de kolumnoj, ordigo kaj pivoto estas registrata kiel paŝo. Paŝoj povas esti malŝaltataj, reordigataj, redaktataj (filtrila valoro, formulo) kaj forigataj, kun tuja reruligo sur la ŝargitaj datumoj.
- **Apliki al alia dosiero…**: paŝoj estas reruligataj sur alia CSV/TSV/JSON (kolumnoj kongruas laŭ nomo; neaplikeblaj paŝoj estas preterlasataj kaj klarigataj). **Eksporto/importo de kajero `.json`** (sen datumoj), **eksporto de JS-skripto** (Node 18+, sen dependecoj: ĝi enkorpigas la proprajn funkciojn de la apo, do donas la saman CSV-on; pivoto iras al dua CSV) kaj **SQL-eksporto** (ĉeno de CTE, PostgreSQL/norma; formuloj sen SQL-ekvivalento estas markitaj TODO).
- Riparoj: la CSV-eksportoj de la apo komenciĝis per `BOM` plus komo (malplena komenca kapa kolumno); nun nur la `BOM`. "Forigi duoblojn" nun konservas la krudan fonton vicigita (ŝanĝo de kolumna tipo post deduplikado donis malĝustajn valorojn).
- Limoj: neniuj kunigoj inter dosieroj; la teksto de la ŝargita dosiero restas en paĝa memoro por reruligoj (ne konservata).

- 7.3.5 — 2026-10-22: fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grandeco
- 7.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracioj, protekto kontraŭ klakŝtelo
- 7.3.2 — 2026-10-22: **riparo**: demonstraj datumaroj, specimenaj ĉipoj, alglua ekzemplo, malplenaj kontriloj de vicoj/kolumnoj kaj etikedoj de la lingva elektilo nun sekvas la elektitan lingvon.
- 7.3.1 — 2026-10-22: **riparo**: la paĝa titolo nun sekvas la elektitan lingvon.
### 7.3.3 — 2026-10-22
- Indikilo "Datumoj en memoro" apud la dosiera informo (grandeco de ŝargita teksto; la JS-memoro de la langeto en la ŝvebinformo, kiam la retumilo raportas ĝin), averto por dosieroj super 50 MB kaj mesaĝo se la legado de la dosiero malsukcesas.
- Poŝtelefone: neniu teksto sub 12 px kaj tuŝceloj de almenaŭ 24 px (WCAG 2.5.8).

### 7.2.0 — 14 oktobro 2026
- Tabela serĉo laŭ pertineco (FFF.search), konservante manan ordigon.
- "Personaj datumoj": loka skanado kaj maskita CSV-eksporto (FFF.pii).
- Komunaj moduloj core, label, bundle, search, pii; novaj testoj: `tests/fff-r8.test.mjs`.

### 7.1.4 — 12 oktobro 2026
- La versio kaj la dato de la lasta ĝisdatigo estas montrataj en la apo (piedlinio).

### 7.1.3 — 11 oktobro 2026
- La demonstra datumaro Iriso nun enhavas la klasikajn 150 vicojn (antaŭe 20).
- Ordigo estas ekigata per klako ie ajn sur la kapa ĉelo (ne nur sur la nomo), havas `aria-sort` kaj funkcias per klavaro; la tipa elektilo ne ordigas.
- Riparo de malsimetrio: la ĝustigita formulo nun uzas la populacian norman devion en la normigo (kontrolita kontraŭ scipy `skew(bias=False)`).
- La norma devio estas etikedita "(n−1)" (specimeno) en ĉiuj 7 lingvoj.
- CSP: `connect-src 'none'` (la apo faras absolute neniujn retajn petojn).

### 7.1.2 — 11 oktobro 2026
- Sekureco: la kalkulita kolumno uzas propran esprimtaksilon (sen `eval`/`new Function`); la CSP ne plu enhavas `'unsafe-eval'` kaj `'unsafe-inline'` por skriptoj (script-src per SHA-256-haketo), kaj `worker-src` estas `'none'`. La konduto de ekzistantaj formuloj estas identa (kontrolita sur 25 esprimoj).
- Formuloj: novaj funkcioj `floor`, `ceil`, `exp`, `log10`, `sin`, `cos`, la konstanto `pi` kaj la ternara operatoro `a>b?x:y`, kun ĝisdatigita indiko en ĉiuj 7 lingvoj.
- Alirebleco: langetoj nun estas navigeblaj per klavaro (Tab, sagoj, Home/End, Enter/Spaco), kun ARIA-roloj `tablist`/`tab`/`tabpanel`.
- Presado: presa stilo, kiu konservas nur la aktivan panelon.

### 7.1.1 — 11 oktobro 2026
- Alirebleco: titolo h1, ĉefa areo (main), etikedoj por la lingva elektilo kaj la etosa butono, stato-regiono por sciigoj; axe-kontrolo sen malobservoj.
- Langeto Korelacioj: klariga legendo kaj la plej forta paro de kolumnoj, en ĉiuj 7 lingvoj.
- Versio ĝisdatigita al v7.1.1.

## Licenco

MIT — vidu la dosieron LICENSE

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf
