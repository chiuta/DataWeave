# Jurnal de modificări — DataWeave

Format: [SemVer](https://semver.org/lang/ro/) (MAJOR.MINOR.PATCH). Istoricul complet al versiunilor anterioare este în secțiunea „Istoric / Changelog” din [README.ro.md](README.ro.md).

## 8.5.2 — 2026-12-27

- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 8.5.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 8.5.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.

## 8.4.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 8.4.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 8.4.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 8.4.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 8.4.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 8.3.10 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 8.3.3 — 2026-11-03

Etapa 4: Laboratorul de reproducere (afirmație + date atașate, plic claim/repro) și primirea clasamentelor A/B (experiment/ab) ca tabel

## 8.3.2 — 2026-11-03

Accesibilitate: meniul „Trimite către…” / „Primește…” stă într-un reper ARIA (regula axe «region»); secțiunea seifului folosește h2. Cod comun din hub.

## 8.3.1 — 2026-11-03

Plic FFF (.fff.json) v1: butonul „Trimite către…” (aplicații, fișier, clipboard, cod QR, alte file) și „Primește…”. Cod comun din hub: tools/fff-envelope.js (injectat, nu copiat de mână). Tabelul vizibil se trimite ca table/csv.

## 8.3.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 8.3.0 — 2026-11-01

- Corectat: adaptorul «Trimite la…» nu mai aruncă eroare când kitul FFF lipsește (gardian pe fiecare bloc; găsit de testul «fără kit» din CI).

Nou: «Trimite la…» (fff-kit, modulul FFF.bridge) — după orice export de fișier (GPX, ICS, CSV, Markdown) apare butonul «Trimite la…» către aplicațiile compatibile, iar importul de fișiere al aplicației primește plicuri .fff.json trimise de ele, cu confirmare înainte de import. Fără rețea, fără telemetrie.

## 8.2.1 — 2026-10-28

### Corectat
- Parquet: coloanele întregi **fără semn** (`uint32`, `uint64`; tipurile logice INTEGER cu `isSigned=false` și tipurile convertite UINT_*) erau afișate cu semn (ex. `4294967295` apărea `-1`, `2^64-1` apărea `-1`). Descoperit cu fișiere generate de pyarrow 26; acoperit de testele noi.

### Adăugat (teste)
- Fixture-uri sintetice noi în `tests/fixtures/` (xlwt 1.3.0, LibreOffice 24.2, pyarrow 26, fastparquet 2026.9.0), descrise în `tests/fixtures/README.md`, și `tests/fixtures-real.test.mjs`. Nu sunt produse de Microsoft Excel.

### Limite documentate (neschimbate)
- Timestamp-urile microsecunde/nanosecunde sunt trunchiate la milisecunde; tipurile TIME (afișate ca întreg brut) și Float16 (octeți în hex) nu sunt formatate; o primă foaie goală dă eroare „gol” chiar dacă a doua are date.

## 8.2.0 — 2026-10-27

### Adăugat
- Import `.xls` (Excel 97-2003, BIFF8) fără biblioteci: container OLE2 + înregistrări BIFF8 (prima foaie vizibilă, texte din SST inclusiv cu CONTINUE, numere, RK/MULRK, booleeni, valori în cache ale formulelor, date din formatele de număr, sistemele de date 1900/1904). Funcționează și la „Aplică pe alt fișier” din Caiet. Fișierele criptate cu parolă și BIFF2-5 primesc mesaje clare.
- Import Parquet `.parquet` fără biblioteci: tabele plate, pagini v1/v2, PLAIN + dicționar + RLE pentru booleeni, compresie necomprimat / SNAPPY / GZIP (GZIP prin `DecompressionStream`), tipuri bool, int32/int64 (exact), float/double, text, dată, timestamp, zecimal, INT96, nuluri. Pentru ZSTD/LZ4/BROTLI/LZO, codificări DELTA_*/BYTE_STREAM_SPLIT și coloane imbricate: mesaj clar cu numele codecului/codificării.
- Mesaje noi în cele 8 limbi (traducerile fr/it/es/pt/de/hu sunt automate, neverificate de vorbitori nativi).
- Test nou `tests/xls-parquet.test.mjs` (38 de verificări) cu fișiere de test în `tests/fixtures/`, generate cu LibreOffice (xls) și pyarrow 26 (parquet), adică nu cu codul aplicației.
- Refactorizare mică: scrierea CSV din grila Excel este comună (`gridCsv`).

### Nu s-a implementat / limite
- Testele `.xls` folosesc doar fișiere LibreOffice, nu fișiere scrise de Microsoft Excel; cazurile „criptat” și „BIFF5” sunt simulate prin modificarea unui octet (doar detecția). Parquet: verificat cu pyarrow, nu cu Spark/DuckDB/Hive; citirea necesită tot fișierul în memorie.
- Parquet: ZSTD/LZ4/BROTLI/LZO, DELTA_BINARY_PACKED / DELTA_(LENGTH_)BYTE_ARRAY / BYTE_STREAM_SPLIT, coloane imbricate, fișiere criptate; `.xls` BIFF2-5 și criptat; Web Worker / streaming (planificat).

### Observații
- Exportul graficelor în SVG și PNG („⬇ SVG” / „⬇ PNG”) exista deja; neschimbat.

## 8.1.0 — 2026-10-27

### Adăugat
- Import Excel `.xlsx` / `.xlsm`: cititor compact fără biblioteci (ZIP cu `DecompressionStream`, XML cu `DOMParser`), prima foaie vizibilă, valori în cache ale formulelor, date calendaristice din stiluri, rânduri goale omise. Funcționează și la „Aplică pe alt fișier” din Caiet.
- Mesaje clare pentru `.xls` vechi și pentru fișiere Excel ilizibile.
- Test de performanță `tests/perf.test.mjs` (CSV sintetic, 50 000 - 500 000 de rânduri) și cifre orientative în README.
- Cale rapidă în `parseMaybeNumber` (rezultate identice, verificat pe 9 000 de șiruri).
- Texte noi în cele 8 limbi (traducerile fr/it/es/pt/de/hu sunt automate, neverificate de vorbitori nativi).
- Teste noi: `tests/xlsx.test.mjs` (22 de verificări), `tests/perf.test.mjs`.

### Nu s-a implementat
- Parquet: ar necesita decodare Thrift + Snappy; marcat „planificat”.
- Web Worker / streaming: parsarea rămâne pe firul principal; marcat „planificat”.
- `.xls` vechi (BIFF) și fișiere Excel protejate cu parolă.

### Observații
- Exportul graficelor în SVG/PNG exista deja.
- Timpii din test au fost măsurați pe un container foarte încărcat; repetă pe propriul calculator.

## 8.0.0 — 2026-10-26

Versiunea anterioară; vezi README.ro.md.
