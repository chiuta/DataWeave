# DataWeave

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 8.4.3 · **Përditësuar së fundi:** 22 nëntor 2026

**Statusi:** i qëndrueshëm · **Offline:** i plotë

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një punishte për vizualizimin dhe analizën e të dhënave tabelare, drejtpërdrejt në shfletues.

**Aplikacioni live:** https://chiuta.github.io/DataWeave/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

DataWeave është një aplikacion HTML me një skedar të vetëm për eksplorimin e skedarëve CSV, TSV, JSON dhe Excel (.xlsx): tabelë, statistika, grafikë, tabelë kryesore (pivot) dhe korrelacione. Është projektuar, siç e thotë vetë aplikacioni, për gazetarë, kërkues dhe mësues; të dhënat tuaja mbeten në pajisjen tuaj.

## Veçoritë

- Ngarkim duke tërhequr një skedar, me „Choose file“ ose „Paste data“ (CSV, TSV, JSON); tri bashkësi demonstruese të dhënash: Iris (lule, klasikët 150 rreshta), European Cities, Monthly Sales.
- Skedat Tabela (renditje me klikim kudo në qelizën e kreut ose Enter/Space mbi emër), Statistika, Grafikë, Pivot, Korrelacione.
- Filtra të shumëfishtë („+ Add“, „Clear all“).
- Mjete për të dhënat: heqja e dublikatave, heqja e hapësirave boshe në skaje, kolonë e llogaritur, rirenditja dhe fshehja e kolonave.
- Grafikë: me shtylla, vijor, shpërndarjeje, histogram, kuti (box plot), hartë nxehtësie, qarkor; agregime (shuma, mesatarja, mediana, numri, minimumi, maksimumi, devijimi standard), ngjyra sipas kolonës, Top-N, horizontal, etiketa vlerash, i grumbulluar.
- Regresion (linear, logaritmik, eksponencial, fuqi, polinomial i shkallës 2 dhe 3), intervale besimi dhe parashikimi (90/95/99%), kurba normale, mesatarja/mediana, mesatarja lëvizëse.
- Pivot me rreshta, kolona opsionale, vlerë dhe agregim; eksport në CSV.
- Korrelacione Pearson ose Spearman, me eksport në SVG/PNG.
- „Save session“ / „Load session“; eksport i statistikave, JSON, CSV; grafikë si SVG ose PNG.
- Kolona e llogaritur me operatorë aritmetikë, krahasime, operatorin treshe dhe funksione (sqrt, log, log10, abs, round, floor, ceil, min, max, pow, exp, sin, cos, pi), e vlerësuar pa `eval`.
- Temë e çelët/e errët (butoni ☾) dhe ndërfaqe në 7 gjuhë: English, Română, Français, Italiano, Español, Português, Deutsch.
- **Importi nga Excel, `.xlsx` / `.xlsm` (8.1.0):** tërhiqni ose zgjidhni një libër pune; lexohet fleta e parë *e dukshme*, formulat shfaqin vlerën e tyre të llogaritur së fundi, datat zbulohen nga stilet e qelizave. Lexohet tërësisht në shfletues nga një lexues kompakt (ZIP përmes `DecompressionStream`, XML përmes `DOMParser`); pa bibliotekë, pa rrjet. Skedarët e mbrojtur me fjalëkalim nuk mbështeten.
- **Excel i vjetër `.xls` (Excel 97-2003, BIFF8) (8.2.0):** lexohet nga një lexues OLE2/BIFF8 i shkruar me dorë (fleta e parë e dukshme, tekst, numra, RK, vlera logjike, vlera të ruajtura formulash, data nga formatet e numrave, sistemet 1900/1904). **Nuk lexohen:** skedarët e enkriptuar me fjalëkalim (mesazh i qartë), skedarët BIFF2-5 (Excel 95 e më të vjetër; mesazh i qartë), fletët e makrove/grafikëve. Testuar vetëm me skedarë të prodhuar nga LibreOffice (filtri `MS Excel 97`), **jo me skedarë të shkruar nga vetë Microsoft Excel**; rastet e enkriptuara/BIFF5 simulohen duke ndryshuar një bajt (vetëm zbulim).
- **Parquet `.parquet` (8.2.0):** tabela të sheshta (pa lista/hartë/struktura), faqe të dhënash v1 dhe v2, kodime PLAIN, fjalori dhe RLE (vlera logjike), kompresim **pa kompresim, SNAPPY dhe GZIP**. Llojet: vlera logjike, int32/int64 (saktë, përmes BigInt), float/double, tekst, datë, vulë kohore (ms/µs/ns, shfaqur në UTC), decimal, INT96. **Nuk lexohen (mesazh i qartë):** kompresimi ZSTD/LZ4/BROTLI/LZO, kodimet DELTA_* dhe BYTE_STREAM_SPLIT, kolona të ndërfutura, skedarë të enkriptuar. Testuar me skedarë të shkruar nga pyarrow 26 (jo me dalje nga Spark/DuckDB/Hive); i gjithë skedari lexohet në memorie (pa transmetim).
- **Test performance (8.1.0):** `tests/perf.test.mjs` gjeneron CSV sintetike (8 kolona) në faqe dhe mat ngarkimin dhe ndërrimin e skedave. Ekzekutim orientues në një kontejner të përbashkët me 2 vCPU dhe ngarkesë shumë të lartë (load average ≈ 37, pra këto janë kufij të sipërm; përsëriteni në kompjuterin tuaj): 50 000 rreshta (2,4 MB) ≈ 7 s për ngarkim; 200 000 rreshta (9,8 MB) ≈ 15 s; 500 000 rreshta (24,9 MB) ≈ 32 s, me memorie JS rreth 290 MB; skedat Statistika dhe Korrelacione rriten afërsisht në mënyrë lineare me rreshtat. **Analizimi dhe përcaktimi i llojeve ekzekutohen në fillin kryesor (ende pa Web Worker ose transmetim - e planifikuar)**, prandaj faqja nuk përgjigjet gjatë ngarkimit të një skedari të madh.
- Një rrugë e shpejtë në analizimin e numrave (rezultate identike, kontrolluar me test në 9 000 vargje) dhe shënimi për `.xlsx` në zonën e hedhjes.
- Eksporti i grafikëve si SVG/PNG ekzistonte tashmë („⬇ SVG“ / „⬇ PNG“).

## Veçori të reja (7.2.0)

- **Kërkim në tabelë sipas rëndësisë** (BM25, toleranca ndaj gabimeve të shtypit, diakritikët injorohen), kur tabela nuk ka renditje manuale; treguesi shfaq „· by relevance“. Zbatohet për më së shumti 20000 rreshta; mbi këtë kufi mbetet kërkimi i vjetër fjalë për fjalë.
- **„Të dhëna personale“**: skanon lokalisht qelizat e dukshme (e-mail, telefon, IBAN, CNP, kartë, IP, sekrete; opsionalisht emra/adresa, me shumë alarme të rreme), shfaq një tabelë me përputhjet dhe eksporton një CSV me vlera të maskuara (zëvendësim i plotë ose i pjesshëm). Rezultatet janë orientuese: mungesa e përputhjes nuk garanton që të dhënat nuk përmbajnë të dhëna personale.
- Përfshihen modulet e përbashkëta „fff-kit“ (versioni në fund të faqes hap dialogun e transparencës); aplikacioni nuk përdor asnjë ruajtje, prandaj dialogu i kopjes rezervë nuk ka çfarë të ruajë.
- Tekstet e reja janë në 7 gjuhët e ndërfaqes; **përkthimet nuk janë kontrolluar nga folës amtarë.**

## Udhëzues përdorimi

1. Zgjidhni gjuhën nga menyja e gjuhëve.
2. Te „New data“ tërhiqni një skedar CSV/TSV/JSON, shtypni „Choose file“ ose „Paste data“ (pastaj „Load“); ose zgjidhni një bashkësi demonstruese të dhënash.
3. Në skedën Tabela renditni duke klikuar kreun; „+ Add“ nën Filtra shton një kusht (Enter e konfirmon).
4. Te „Data tools“ mund të hiqni dublikatat, të hiqni hapësirat boshe në skaje, të krijoni një „+ Computed column“ ose të rirenditni/fshehni kolona.
5. Te Grafikët zgjidhni llojin, boshtet X dhe Y dhe agregimin, pastaj opsionalisht regresionin ose intervalet; shkarkoni me „⬇ SVG“ / „⬇ PNG“.
6. Te Pivot zgjidhni rreshtat, kolonat, vlerën dhe agregimin, pastaj „Export CSV“.
7. Te Korrelacionet zgjidhni metodën (Pearson ose Spearman).
8. „Save session“ e ruan punën tuaj në një skedar, që e rifilloni me „Load session“.
9. Esc mbyll panelet e hapura (formulari i kolonës, zona e ngjitjes, dritarja „About“).

## Privatësia dhe rrjeti

- Aplikacioni nuk përdor `localStorage`, `sessionStorage` apo IndexedDB dhe nuk bën asnjë kërkesë rrjeti (pa `fetch`, CDN apo skripte të jashtme). Të dhënat e ngarkuara përpunohen në memorie dhe zhduken kur rifreskohet faqja, përveç asaj që ruani përmes eksporteve.
- Përmban vetëm lidhje, që hapen me klikim, drejt Buy Me a Coffee dhe chiuta.github.io.

## Ekzekutimi lokal / offline

Shkarkoni `index.html` dhe hapeni në një shfletues; nuk ka nevojë për internet.

## Historiku / Ditari i ndryshimeve

### 8.2.0 — 27.10.2026
- Importi i Excel-it të vjetër `.xls` (BIFF8) dhe i Parquet (tabela të sheshta; pa kompresim/Snappy/GZIP; PLAIN/fjalori) me lexues të shkruar me dorë, pa bibliotekë; mesazhe të qarta për atë që nuk lexohet. Teste: `tests/xls-parquet.test.mjs` (38 kontrolle, mostra të bëra me LibreOffice dhe pyarrow). Eksporti i grafikëve në SVG/PNG ekzistonte tashmë.

### 8.1.0 — 27.10.2026
- Importi nga Excel (`.xlsx`/`.xlsm`, fleta e parë e dukshme) me një lexues kompakt, pa varësi.
- Testi i performancës `tests/perf.test.mjs` me numra orientues në README; rrugë e shpejtë në analizimin e numrave.
- Të pambaruara: Parquet (e planifikuar), Web Worker / transmetim (e planifikuar), `.xls` i vjetër.
- Ekzistonte tashmë: eksporti i grafikëve në SVG/PNG. Test i ri: `tests/xlsx.test.mjs`.

### 8.0.0 — 26.10.2026

- **Fletore e riprodhueshme** (skedë e re „Notebook“): çdo filtër, „Remove duplicates“, „Trim whitespace“, kolonë e llogaritur, ndryshim lloji, fshehje/rirenditje kolonash, renditje dhe pivot regjistrohet si hap. Hapat mund të çaktivizohen, rirenditen, redaktohen (vlera e filtrit, formula) dhe fshihen, me ekzekutim të menjëhershëm të ri mbi të dhënat e ngarkuara.
- **Apply to another file…**: hapat ekzekutohen sërish mbi një CSV/TSV/JSON tjetër (kolonat përputhen sipas emrit; hapat që nuk zbatohen anashkalohen dhe shpjegohen). **Eksport/import i fletores `.json`** (pa të dhëna), **eksport skripti JS** (Node 18+, pa varësi: përfshin funksionet e vetë aplikacionit, prandaj jep të njëjtin CSV; një pivot shkon në një CSV të dytë) dhe **eksport SQL** (zinxhir CTE, PostgreSQL/standard; formulat pa ekuivalent SQL shënohen TODO).
- Rregullime: eksportet CSV të aplikacionit fillonin me një `BOM` plus një presje (kolonë e zbrazët kreu në fillim); tani vetëm `BOM`. „Remove duplicates“ tani e mban burimin e papërpunuar të përafruar (ndryshimi i llojit të një kolone pas heqjes së dublikatave jepte vlera të gabuara).
- Kufizime: pa bashkime (join) mes skedarëve; teksti i skedarit të ngarkuar mbetet në memorien e faqes për ekzekutime të reja (nuk ruhet).

- 7.3.5 — 22.10.2026: fff-kit 1.1.4: objektiva prekjeje dhe madhësia minimale e tekstit
- 7.3.4 — 22.10.2026: fff-kit 1.1.2: PBKDF2 600 000 përsëritje, mbrojtje kundër clickjacking
- 7.3.2 — 22.10.2026: **rregullim**: bashkësitë demonstruese të dhënash, çipet e shembujve, shembulli i ngjitjes, numëruesit e rreshtave/kolonave bosh dhe etiketat e përzgjedhësit të gjuhës ndjekin tani gjuhën e zgjedhur.
- 7.3.1 — 22.10.2026: **rregullim**: titulli i faqes ndjek tani gjuhën e zgjedhur.
### 7.3.3 — 22.10.2026
- Një tregues „Data in memory“ pranë informacionit të skedarit (madhësia e tekstit të ngarkuar; memoria JS e skedës në këshillën e mjetit kur shfletuesi e raporton), një paralajmërim për skedarë mbi 50 MB dhe një mesazh nëse leximi i skedarit dështon.
- Celular: pa tekst nën 12 px dhe objektiva prekjeje të paktën 24 px (WCAG 2.5.8).

### 7.2.0 — 14 tetor 2026
- Kërkim në tabelë sipas rëndësisë (FFF.search), duke ruajtur renditjen manuale.
- „Të dhëna personale“: skanim lokal dhe eksport CSV i maskuar (FFF.pii).
- Module të përbashkëta core, label, bundle, search, pii; teste të reja: `tests/fff-r8.test.mjs`.

### 7.1.4 — 12 tetor 2026
- Versioni dhe data e përditësimit të fundit shfaqen në aplikacion (fund faqeje).

### 7.1.3 — 11 tetor 2026
- Bashkësia demonstruese Iris përmban tani 150 rreshtat klasikë (më parë 20).
- Renditja nxitet me klikim kudo në qelizën e kreut (jo vetëm mbi emër), ka `aria-sort` dhe funksionon nga tastiera; përzgjedhësi i llojit nuk rendit.
- Rregullimi i asimetrisë (skewness): formula e rregulluar përdor tani devijimin standard të popullatës në standardizim (kontrolluar me scipy `skew(bias=False)`).
- Devijimi standard etiketohet „(n−1)“ (i kampionit) në të 7 gjuhët.
- CSP: `connect-src 'none'` (aplikacioni nuk bën fare kërkesa rrjeti).

### 7.1.2 — 11 tetor 2026
- Siguria: kolona e llogaritur përdor vlerësuesin e vet të shprehjeve (pa `eval`/`new Function`); CSP nuk përmban më `'unsafe-eval'` dhe `'unsafe-inline'` për skriptet (script-src sipas hash-it SHA-256), dhe `worker-src` është `'none'`. Sjellja e formulave ekzistuese është identike (kontrolluar në 25 shprehje).
- Formula: funksione të reja `floor`, `ceil`, `exp`, `log10`, `sin`, `cos`, konstantja `pi` dhe operatori treshe `a>b?x:y`, me këshillën e përditësuar në të 7 gjuhët.
- Qasshmëria: skedat navigohen tani me tastierë (Tab, shigjeta, Home/End, Enter/Space), me role ARIA `tablist`/`tab`/`tabpanel`.
- Printimi: një stil printimi që mban vetëm panelin aktiv.

### 7.1.1 — 11 tetor 2026
- Qasshmëria: titulli h1, zona kryesore (main), etiketa për përzgjedhësin e gjuhës dhe butonin e temës, zonë statusi për njoftimet; kontrolli axe pa shkelje.
- Skeda Korrelacione: legjendë shpjeguese dhe çifti më i fortë i kolonave, në të 7 gjuhët.
- Versioni u përditësua në v7.1.1.

## Licenca

MIT — shihni skedarin LICENSE

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakti: alexio@trom.tf
