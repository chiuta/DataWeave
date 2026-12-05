# DataWeave

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 8.4.3 · **Zadnje ažuriranje:** 2026-11-22

**Status:** stabilna · **Izvan mreže:** potpuno

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Radionica za vizualizaciju i analizu tabličnih podataka izravno u pregledniku.

**Aplikacija uživo:** https://chiuta.github.io/DataWeave/

![Snimka zaslona](screenshot.en.png)

## Što je to

DataWeave je HTML aplikacija u jednoj datoteci za istraživanje datoteka CSV, TSV, JSON i Excel (.xlsx): tablica, statistika, grafikoni, zaokretna tablica i korelacije. Namijenjena je, kako to kaže sama aplikacija, novinarima, istraživačima i nastavnicima; vaši podaci ostaju na vašem uređaju.

## Značajke

- Učitavanje povlačenjem datoteke, gumbima „Odaberi datoteku” ili „Zalijepi podatke” (CSV, TSV, JSON); tri demonstracijska skupa podataka: Iris (cvijeće, klasičnih 150 redaka), Europski gradovi, Mjesečna prodaja.
- Kartice Tablica (sortiranje klikom bilo gdje na ćeliju zaglavlja ili Enter/razmak na nazivu), Statistika, Grafikoni, Zaokretna tablica, Korelacije.
- Višestruki filtri („+ Dodaj”, „Očisti sve”).
- Alati za podatke: uklanjanje duplikata, skraćivanje razmaka, izračunati stupac, promjena redoslijeda i skrivanje stupaca.
- Grafikoni: stupčasti, linijski, raspršeni, histogram, okvir s ticalima, toplinska karta, kružni; agregacije (zbroj, prosjek, medijan, broj, minimum, maksimum, standardna devijacija), boja prema stupcu, Top-N, vodoravni, oznake vrijednosti, naslagani.
- Regresija (linearna, logaritamska, eksponencijalna, potencijska, polinomna 2. i 3. stupnja), intervali pouzdanosti i predviđanja (90/95/99 %), normalna krivulja, prosjek/medijan, pomični prosjek.
- Zaokretna tablica s recima, neobveznim stupcima, vrijednošću i agregacijom; izvoz u CSV.
- Pearsonove ili Spearmanove korelacije, s izvozom u SVG/PNG.
- „Spremi sesiju” / „Učitaj sesiju”; izvoz statistike, JSON, CSV; grafikoni kao SVG ili PNG.
- Izračunati stupac s aritmetičkim operatorima, usporedbama, ternarnim operatorom i funkcijama (sqrt, log, log10, abs, round, floor, ceil, min, max, pow, exp, sin, cos, pi), izračunava se bez `eval`.
- Svijetla/tamna tema (gumb ☾) i sučelje na 7 jezika: English, Română, Français, Italiano, Español, Português, Deutsch.
- **Uvoz iz Excela, `.xlsx` / `.xlsm` (8.1.0):** povucite ili odaberite radnu knjigu; čita se prvi *vidljivi* list, formule prikazuju zadnju izračunatu vrijednost, datumi se prepoznaju prema stilovima ćelija. Čita se u cijelosti u pregledniku kompaktnim čitačem (ZIP preko `DecompressionStream`, XML preko `DOMParser`); bez biblioteke, bez mreže. Datoteke zaštićene zaporkom nisu podržane.
- **Stari Excel `.xls` (Excel 97-2003, BIFF8) (8.2.0):** čita se ručno napisanim čitačem OLE2/BIFF8 (prvi vidljivi list, tekst, brojevi, RK, logičke vrijednosti, predmemorirane vrijednosti formula, datumi iz formata brojeva, sustavi 1900/1904). **Ne čitaju se:** datoteke šifrirane zaporkom (jasna poruka), datoteke BIFF2-5 (Excel 95 i stariji; jasna poruka), listovi makronaredbi/grafikona. Testirano samo s datotekama koje je izradio LibreOffice (filtar `MS Excel 97`), **a ne s datotekama koje je zapisao sam Microsoft Excel**; slučajevi šifriranja/BIFF5 simulirani su izmjenom jednog bajta (samo otkrivanje).
- **Parquet `.parquet` (8.2.0):** ravne tablice (bez popisa/mapa/struktura), podatkovne stranice v1 i v2, kodiranja PLAIN, rječničko i RLE (za logičke vrijednosti), kompresija **bez kompresije, SNAPPY i GZIP**. Tipovi: logički, int32/int64 (točno, preko BigInt), float/double, tekst, datum, vremenska oznaka (ms/µs/ns, prikazana u UTC-u), decimal, INT96. **Ne čitaju se (jasna poruka):** kompresija ZSTD/LZ4/BROTLI/LZO, kodiranja DELTA_* i BYTE_STREAM_SPLIT, ugniježđeni stupci, šifrirane datoteke. Testirano s datotekama koje je zapisao pyarrow 26 (ne s izlazom iz Sparka/DuckDB-a/Hivea); cijela se datoteka čita u memoriju (bez strujanja).
- **Test performansi (8.1.0):** `tests/perf.test.mjs` generira na stranici sintetičke CSV-ove (8 stupaca) i mjeri učitavanje i prebacivanje kartica. Orijentacijsko izvođenje na dijeljenom spremniku s 2 vCPU-a uz vrlo veliko opterećenje (prosječno opterećenje ≈ 37, pa su to gornje granice; ponovite na svojem računalu): 50 000 redaka (2,4 MB) ≈ 7 s za učitavanje; 200 000 redaka (9,8 MB) ≈ 15 s; 500 000 redaka (24,9 MB) ≈ 32 s, uz JS memoriju oko 290 MB; kartice Statistika i Korelacije rastu otprilike linearno s brojem redaka. **Raščlanjivanje i otkrivanje tipova odvijaju se na glavnoj niti (još nema Web Workera ni strujanja - planirano)**, pa stranica ne reagira dok se učitava velika datoteka.
- Brzi put u raščlanjivanju brojeva (identični rezultati, provjereno testom na 9 000 nizova) i napomena o `.xlsx` u zoni za ispuštanje.
- Izvoz grafikona u SVG/PNG već je postojao („⬇ SVG” / „⬇ PNG”).

## Nove značajke (7.2.0)

- **Pretraživanje tablice po relevantnosti** (BM25, tolerancija na tipfelere, dijakritici se zanemaruju), kada tablica nema ručno sortiranje; pokazatelj prikazuje „· po relevantnosti”. Primjenjuje se na najviše 20000 redaka; iznad te granice ostaje staro doslovno pretraživanje.
- **„Osobni podaci”**: lokalno skenira vidljive ćelije (e-mail, telefon, IBAN, CNP, kartica, IP, tajne; po želji imena/adrese, s mnogo lažnih pogodaka), prikazuje tablicu pogodaka i izvozi CSV s maskiranim vrijednostima (potpuna ili djelomična zamjena). Rezultati su orijentacijski: izostanak pogotka ne jamči da podaci ne sadrže osobne informacije.
- Uključeni su zajednički moduli „fff-kit” (verzija u podnožju otvara dijalog o transparentnosti); aplikacija ne koristi pohranu, pa dijalog sigurnosne kopije nema što spremiti.
- Novi tekstovi su na 7 jezika sučelja; **prijevode nisu provjerili izvorni govornici.**

## Korisnički vodič

1. Odaberite jezik u izborniku jezika.
2. Pod „Novi podaci” povucite datoteku CSV/TSV/JSON, pritisnite „Odaberi datoteku” ili „Zalijepi podatke” (zatim „Učitaj”); ili odaberite demonstracijski skup podataka.
3. Na kartici Tablica sortirate klikom na zaglavlje; „+ Dodaj” pod Filtrima dodaje uvjet (Enter potvrđuje).
4. Pod „Alati za podatke” možete ukloniti duplikate, skratiti razmake, stvoriti „+ Izračunati stupac” ili promijeniti redoslijed/sakriti stupce.
5. U Grafikonima birate vrstu, osi X i Y i agregaciju, zatim po želji regresiju ili intervale; preuzimate s „⬇ SVG” / „⬇ PNG”.
6. U Zaokretnoj tablici birate retke, stupce, vrijednost i agregaciju, zatim „Izvezi CSV”.
7. U Korelacijama birate metodu (Pearson ili Spearman).
8. „Spremi sesiju” čuva vaš rad u datoteci koju nastavljate s „Učitaj sesiju”.
9. Esc zatvara otvorene ploče (obrazac stupca, područje za lijepljenje, prozor „O programu”).

## Privatnost i mreža

- Aplikacija ne koristi `localStorage`, `sessionStorage` ni IndexedDB i ne šalje mrežne zahtjeve (nema `fetch`, CDN-a ni vanjskih skripti). Učitani se podaci obrađuju u memoriji i nestaju pri ponovnom učitavanju, osim onoga što spremite izvozom.
- Sadrži samo poveznice, koje se otvaraju klikom, na Buy Me a Coffee i chiuta.github.io.

## Lokalno pokretanje / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; internet nije potreban.

## Povijest / Popis promjena

### 8.2.0 — 2026-10-27
- Uvoz starog Excela `.xls` (BIFF8) i Parqueta (ravne tablice; bez kompresije/Snappy/GZIP; PLAIN/rječničko) ručno napisanim čitačima, bez biblioteke; jasne poruke o onome što se ne čita. Testovi: `tests/xls-parquet.test.mjs` (38 provjera, uzorci izrađeni pomoću LibreOfficea i pyarrowa). Izvoz grafikona u SVG/PNG već je postojao.

### 8.1.0 — 2026-10-27
- Uvoz iz Excela (`.xlsx`/`.xlsm`, prvi vidljivi list) kompaktnim čitačem bez ovisnosti.
- Test performansi `tests/perf.test.mjs` s orijentacijskim brojkama u README-u; brzi put u raščlanjivanju brojeva.
- Nije učinjeno: Parquet (planirano), Web Worker / strujanje (planirano), stari `.xls`.
- Već postojalo: izvoz grafikona u SVG/PNG. Novi test: `tests/xlsx.test.mjs`.

### 8.0.0 — 2026-10-26

- **Ponovljiva bilježnica** (nova kartica „Bilježnica”): svaki filtar, „Ukloni duplikate”, „Skrati razmake”, izračunati stupac, promjena tipa, skrivanje/promjena redoslijeda stupaca, sortiranje i zaokretna tablica bilježe se kao korak. Koraci se mogu isključiti, preurediti, urediti (vrijednost filtra, formula) i izbrisati, uz trenutačno ponovno izvođenje na učitanim podacima.
- **Primijeni na drugu datoteku…**: koraci se ponovno izvode na drugom CSV-u/TSV-u/JSON-u (stupci se povezuju po imenu; koraci koji se ne primjenjuju preskaču se i objašnjavaju). **Izvoz/uvoz bilježnice kao `.json`** (bez podataka), **izvoz JS skripte** (Node 18+, bez ovisnosti: ugrađuje vlastite funkcije aplikacije, pa daje isti CSV; zaokretna tablica ide u drugi CSV) i **izvoz SQL-a** (lanac CTE-ova, PostgreSQL/standard; formule bez SQL ekvivalenta označene su s TODO).
- Ispravci: CSV izvozi aplikacije počinjali su s `BOM` plus zarez (prazan početni stupac zaglavlja); sada samo `BOM`. „Ukloni duplikate” sada održava izvorne podatke poravnatima (promjena tipa stupca nakon uklanjanja duplikata davala je pogrešne vrijednosti).
- Ograničenja: nema spajanja među datotekama; tekst učitane datoteke ostaje u memoriji stranice za ponovna izvođenja (ne sprema se).

- 7.3.5 — 2026-10-22: fff-kit 1.1.4: površine za dodir i minimalna veličina teksta
- 7.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracija, zaštita od clickjackinga
- 7.3.2 — 2026-10-22: **ispravak**: demonstracijski skupovi podataka, čipovi uzoraka, primjer lijepljenja, brojači praznih redaka/stupaca i oznake birača jezika sada prate odabrani jezik.
- 7.3.1 — 2026-10-22: **ispravak**: naslov stranice sada prati odabrani jezik.
### 7.3.3 — 2026-10-22
- Pokazatelj „Podaci u memoriji” pored informacija o datoteci (veličina učitanog teksta; JS memorija kartice u opisu, kada je preglednik prijavi), upozorenje za datoteke veće od 50 MB i poruka ako čitanje datoteke ne uspije.
- Mobilni: bez teksta ispod 12 px i površine za dodir od najmanje 24 px (WCAG 2.5.8).

### 7.2.0 — 14. listopada 2026.
- Pretraživanje tablice po relevantnosti (FFF.search), uz zadržavanje ručnog sortiranja.
- „Osobni podaci”: lokalno skeniranje i izvoz maskiranog CSV-a (FFF.pii).
- Zajednički moduli core, label, bundle, search, pii; novi testovi: `tests/fff-r8.test.mjs`.

### 7.1.4 — 12. listopada 2026.
- Verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji (podnožje).

### 7.1.3 — 11. listopada 2026.
- Demonstracijski skup Iris sada sadrži klasičnih 150 redaka (prije 20).
- Sortiranje se pokreće klikom bilo gdje na ćeliju zaglavlja (ne samo na naziv), ima `aria-sort` i radi s tipkovnice; birač tipa ne sortira.
- Ispravak asimetrije: prilagođena formula sada pri standardizaciji koristi standardnu devijaciju populacije (provjereno prema scipy `skew(bias=False)`).
- Standardna devijacija označena je s „(n−1)” (uzorak) na svih 7 jezika.
- CSP: `connect-src 'none'` (aplikacija uopće ne šalje mrežne zahtjeve).

### 7.1.2 — 11. listopada 2026.
- Sigurnost: izračunati stupac koristi vlastiti evaluator izraza (bez `eval`/`new Function`); CSP više ne sadrži `'unsafe-eval'` i `'unsafe-inline'` za skripte (script-src po SHA-256 hashu), a `worker-src` je `'none'`. Ponašanje postojećih formula je identično (provjereno na 25 izraza).
- Formule: nove funkcije `floor`, `ceil`, `exp`, `log10`, `sin`, `cos`, konstanta `pi` i ternarni operator `a>b?x:y`, s ažuriranom napomenom na svih 7 jezika.
- Pristupačnost: karticama se sada može kretati tipkovnicom (Tab, strelice, Home/End, Enter/razmak), s ARIA ulogama `tablist`/`tab`/`tabpanel`.
- Ispis: stil ispisa koji zadržava samo aktivnu ploču.

### 7.1.1 — 11. listopada 2026.
- Pristupačnost: naslov h1, glavno područje (main), oznake za birač jezika i gumb teme, područje statusa za obavijesti; provjera axe bez prekršaja.
- Kartica Korelacije: objašnjavajuća legenda i najjači par stupaca, na svih 7 jezika.
- Verzija ažurirana na v7.1.1.

## Licenca

MIT — pogledajte datoteku LICENSE

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf
