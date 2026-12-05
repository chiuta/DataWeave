# DataWeave

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 8.4.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** qararlı · **Oflayn:** tam

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Cedvel şeklindeki malümatnı doğrudan brauzerde körsetmek ve tahlil etmek içün bir atölye.

**Canlı ilova:** https://chiuta.github.io/DataWeave/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

DataWeave — CSV, TSV, JSON ve Excel (.xlsx) dosyalarını tedqiq etmek içün bir dosyalıq HTML ilovasıdır: cedvel, istatistika, diagrammalar, ögey cedvel (pivot) ve korrelyatsiyalar. İlovanıñ öz sözleri ile, gazeteciler, tedqiqatçılar ve muallimler içün oluştırılğandır; malümatıñız cihazıñızda qalır.

## İmkânlar

- Dosyanı sürüklep, "Dosya saylañ" yaki "Malümatnı yapıştırıñ" (CSV, TSV, JSON) ile yüklemek; üç demo malümat toplamı: Iris (çiçekler, 150 satırlıq klassik toplam), Avropa şeerleri, Aylıq satışlar.
- Cedvel (başlıq hücresiniñ herhangi bir yerine basıp yaki addaki Enter/Boşluq ile tizmek), İstatistika, Diagrammalar, Pivot, Korrelyatsiyalar sekmeleri.
- Çoq süzgeçler ("+ Ekle", "Hepsini temizle").
- Malümat quralları: eşlerini çıqarmaq, boşluqlarnı qırpmaq, hesaplanğan sütun, sütunlarnı yañıdan tertiplemek ve gizlemek.
- Diagrammalar: sütunlı, siziqlı, dağılım, histogramma, qutu diagrammı, issilik haritası, daire; agregatsiyalar (cem, ortaça, mediana, sayı, eñ az, eñ çoq, standart ayrılma), sütun boyunca renk, Top-N, ufqiy, qıymet etiketleri, yığma.
- Regressiya (siziqlı, logarifmik, üstel, derece, 2 ve 3 dereceli polinom), ışanç ve tahmin aralıqları (90/95/99%), normal egri, ortaça/mediana, kayan ortaça.
- Satırlar, ihtiyariy sütunlar, qıymet ve agregatsiya ile pivot; CSV ihracı.
- Pearson yaki Spearman korrelyatsiyaları, SVG/PNG ihracı ile.
- "Seansnı saqla" / "Seansnı yükle"; istatistikanıñ, JSON'nıñ, CSV'niñ ihracı; diagrammalar SVG yaki PNG olaraq.
- Aritmetik operatorlar, qıyaslamalar, üçlü operator ve fonksiyalar (sqrt, log, log10, abs, round, floor, ceil, min, max, pow, exp, sin, cos, pi) ile hesaplanğan sütun, `eval` olmadan değerlendirilir.
- Açıq/qaranğı tema (☾ töğmesi) ve 7 tilde arayüz: English, Română, Français, Italiano, Español, Português, Deutsch.
- **Excel ithali, `.xlsx` / `.xlsm` (8.1.0):** iş kitabını sürükleñ yaki saylañ; birinci *körünür* varaq oqula, formulalar soñki hesaplanğan qıymetni köstere, tarihlar hücre üslüplerinden añlanıla. Ihçam bir oquvcı ile tamamen brauzerde oqula (ZIP — `DecompressionStream` vasıtasılen, XML — `DOMParser` vasıtasılen); kütüphane yoq, ağ yoq. Parol ile qorçalğan dosyalar desteklenmey.
- **Eski Excel `.xls` (Excel 97-2003, BIFF8) (8.2.0):** qol ile yazılğan OLE2/BIFF8 oquvcısı ile oqula (birinci körünür varaq, metin, sanlar, RK, mantıqiy qıymetler, keşte saqlanğan formula qıymetleri, san formatlarından tarihlar, 1900/1904 sistemleri). **Oqulmay:** parol ile şifrelengen dosyalar (açıq mesaj), BIFF2-5 dosyaları (Excel 95 ve daha eski; açıq mesaj), makro/diagramma varaqları. Yalıñız LibreOffice'niñ (`MS Excel 97` süzgeci) yarattığı dosyalarla sınalğan, **Microsoft Excel'niñ öz yazğan dosyaları ile degil**; şifrelengen/BIFF5 vaqialarına bir baytnı deñiştirip taqlit etilgen (yalıñız añlama).
- **Parquet `.parquet` (8.2.0):** tüz cedveller (tizmeler/haritalar/strukturalar yoq), v1 ve v2 malümat saifeleri, PLAIN, lüğet ve RLE (mantıqiy) kodlamaları, **sıqıştırmasız, SNAPPY ve GZIP** sıqıştırması. Cinsler: mantıqiy, int32/int64 (tam, BigInt vasıtasılen), float/double, metin, tarih, vaqıt damğası (ms/µs/ns, UTC olaraq körsetilir), decimal, INT96. **Oqulmay (açıq mesaj):** ZSTD/LZ4/BROTLI/LZO sıqıştırması, DELTA_* ve BYTE_STREAM_SPLIT kodlamaları, içice sütunlar, şifrelengen dosyalar. pyarrow 26 ile yazılğan dosyalarla sınalğan (Spark/DuckDB/Hive çıqtısı ile degil); bütün dosya hafızağa oqula (aqım yoq).
- **Ürüm sınavı (8.1.0):** `tests/perf.test.mjs` saifede sünii CSV'ler (8 sütun) yaratır ve yüklenüv ile sekme deñiştirüvni ölçer. Çoq yükli paylaşılğan 2 vCPU qaplamada işaret etici cereyan (yük ortaçası ≈ 37, yani bular üst serhaddir; öz kompyuteriñizde tekrarlañ): 50 000 satır (2,4 MB) ≈ 7 s yüklenüv; 200 000 satır (9,8 MB) ≈ 15 s; 500 000 satır (24,9 MB) ≈ 32 s, JS hafızası 290 MB civarında; İstatistika ve Korrelyatsiyalar sekmeleri satırlarğa taqriben siziqlı büyür. **Ayrıştıruv ve cins añlaw baş cereyanda ise (Web Worker yaki aqım hâlâ yoq - rejelengen)**, şunıñ içün büyük dosya yüklengende saife cevap bermey.
- Sanlarnı ayrıştıruvda tez yol (netice aynı, sınavda 9 000 satırda tekşerilgen) ve taşlama sahasında `.xlsx` añlatması.
- Diagramma ihracı SVG/PNG olaraq evelden bar edi ("⬇ SVG" / "⬇ PNG").

## Yañı imkânlar (7.2.0)

- **Cedvelde allaqiyetlik boyunca qıdıruv** (BM25, yañlışlarğa töleranslıq, diakritikler esapqa alınmay), cedvelde qol ile tizüv olmağanda; köstergiç "· allaqiyetlik boyunca" yazısını köstere. 20000 satırğa qadar tatbiq etile; bundan çoq olsa eski hərfiy qıdıruv qala.
- **"Şahsiy malümat"**: körünür hücrelerni yerinde tarar (e-mail, telefon, IBAN, CNP, kart, IP, sırlar; ihtiyariy olaraq adlar/adresler, çoq yañlış tapuvlar ile), tapılğanlarnıñ cedvelini körsete ve maskelengen qıymetli CSV ihraç ete (tam yaki qısmen deñiştirüv). Netice işaret etici: tapuv olmağanı malümatta şahsiy malümat yoq dep kafil olmay.
- Ortaq "fff-kit" modulleri qoşulğan (alt bilgideki sürüm şeffaflıq penceresini aça); ilova hiç bir saqlama qullanmay, şunıñ içün yedek penceresinde saqlanır bir şey yoq.
- Yañı metinler 7 arayüz tilindedir; **tercimeler ana tilli añlayıcılar tarafından tekşerilmegen.**

## Qullanıcı qılavuzı

1. Til menyusından tilni saylañ.
2. "Yañı malümat" altında CSV/TSV/JSON dosyasını sürükleñ, "Dosya saylañ" yaki "Malümatnı yapıştırıñ" (soñra "Yükle") basıñ; yaki bir demo malümat toplamını saylañ.
3. Cedvel sekmesinde başlıqqa basıp tizesiñiz; Süzgeçler altındaki "+ Ekle" bir şart ekley (Enter tasdıqlay).
4. "Malümat quralları" altında eşlerini çıqarıp, boşluqlarnı qırpıp, "+ Hesaplanğan sütun" yaratıp yaki sütunlarnı yañıdan tertiplep/gizleyebilesiñiz.
5. Diagrammalarda cinsni, X ve Y oqlarını ve agregatsiyanı saylaysıñız, soñra ihtiyariy olaraq regressiyanı yaki aralıqlarnı; "⬇ SVG" / "⬇ PNG" ile indiresiñiz.
6. Pivot'ta satırlarnı, sütunlarnı, qıymetni ve agregatsiyanı saylaysıñız, soñra "CSV ihraç et".
7. Korrelyatsiyalarda usulnı saylañ (Pearson yaki Spearman).
8. "Seansnı saqla" işiñizni bir dosyada saqlay, onı "Seansnı yükle" ile devam ettiresiñiz.
9. Esc açıq panellerni (sütun formı, yapıştıruv saası, "Haqqında" penceresi) qapatır.

## Hususiylik ve ağ

- İlova `localStorage`, `sessionStorage` yaki IndexedDB qullanmay ve hiç bir ağ talebi yapmay (`fetch`, CDN yaki tış skriptler yoq). Yüklengen malümat hafızada işlene ve saife yañıdan yüklengende yoq ola, ihraçlar vasıtasılen saqlağanıñızdan maada.
- Yalıñız basqanda açılğan Buy Me a Coffee ve chiuta.github.io'ğa baylanışlar bar.

## Yerinde / oflayn çalıştıruv

`index.html` dosyasını indirip brauzerde açıñız; internet kerek degil.

## Tarihça / Deñişiklikler

### 8.2.0 — 2026-10-27
- Eski Excel `.xls` (BIFF8) ve Parquet (tüz cedveller; sıqıştırmasız/Snappy/GZIP; PLAIN/lüğet) ithali qol ile yazılğan oquvcılar ile, kütüphanesiz; oqulmağanı içün açıq mesajlar. Sınavlar: `tests/xls-parquet.test.mjs` (38 tekşeriv, LibreOffice ve pyarrow ile yapılğan nümuneler). Diagramma ihracı SVG/PNG olaraq evelden bar edi.

### 8.1.0 — 2026-10-27
- Kütüphanesiz ihçam oquvcı ile Excel ithali (`.xlsx`/`.xlsm`, birinci körünür varaq).
- README'de işaret etici sanlarlı ürüm sınavı `tests/perf.test.mjs`; sanlarnı ayrıştıruvda tez yol.
- Yapılmağan: Parquet (rejelengen), Web Worker / aqım (rejelengen), eski `.xls`.
- Evelden bar: diagramma ihracı SVG/PNG olaraq. Yañı sınav: `tests/xlsx.test.mjs`.

### 8.0.0 — 2026-10-26

- **Tekrarlanabilir defter** (yañı "Defter" sekmesi): er süzgeç, "Eşlerini çıqar", "Boşluqlarnı qırp", hesaplanğan sütun, cins deñişikligi, sütunlarnı gizlemek/yañıdan tertiplemek, tizüv ve pivot bir adım olaraq yazıla. Adımlar yüklengen malümatta derhal yañıdan çalıştırılıp, öge ketirile, yañıdan tertiplene, tüzetile (süzgeç qıymeti, formula) ve silinebile.
- **Başqa dosyağa tatbiq et…**: adımlar başqa CSV/TSV/JSON'da yañıdan çalıştırıla (sütunlar adı boyunca eşleşe; tatbiq olunmağan adımlar atlana ve añlatıla). **Defter `.json` ihracı/ithali** (malümatsız), **JS skript ihracı** (Node 18+, bağımlılıqsız: ilovanıñ öz fonksiyalarını içine ala, şunıñ içün ayrı CSV bere; pivot ekinci CSV'ge keter) ve **SQL ihracı** (CTE zinciri, PostgreSQL/standart; SQL qarşılığı olmağan formulalar TODO olaraq işaretlene).
- Tüzetmeler: ilovanıñ CSV ihraçları `BOM` ve virgül ile başlay edi (boş başta sütun başlığı); endi yalıñız `BOM`. "Eşlerini çıqar" endi ham menba nüshasını hizada tuta (eşlerini çıqarğandan soñ sütun cinsini deñiştirgende yañlış qıymetler çıqa edi).
- Çeklemeler: dosyalar arasında birleştirüv yoq; yüklengen dosya metni yañıdan çalıştıruvlar içün saife hafızasında qala (saqlanmay).

- 7.3.5 — 2026-10-22: fff-kit 1.1.4: tokunuv nişanları ve eñ az metin ölçüsü
- 7.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 tekrarlama, clickjacking'ge qarşı qorçalav
- 7.3.2 — 2026-10-22: **tüzetme**: demo malümat toplamları, nümune çipleri, yapıştıruv nümunesi, boş satır/sütun sayıcıları ve til saylağıcı etiketleri endi saylanğan tilni ögey.
- 7.3.1 — 2026-10-22: **tüzetme**: saife serlevası endi saylanğan tilni ögey.
### 7.3.3 — 2026-10-22
- Dosya malümatı yanında "Hafızadaki malümat" köstergici (yüklengen metin ölçüsü; brauzer bildirse, ipucında sekmeniñ JS hafızası), 50 MB'dan büyük dosyalar içün tenbi ve dosyanı oqumaq muvaffaqiyetsiz olsa mesaj.
- Mobil: 12 px'ten kiçik metin yoq ve tokunuv nişanları eñ az 24 px (WCAG 2.5.8).

### 7.2.0 — 14 Oktyabr 2026
- Allaqiyetlik boyunca cedvel qıdıruvı (FFF.search), qol ile tizüv saqlanıp.
- "Şahsiy malümat": yerinde taramaq ve maskelengen CSV ihracı (FFF.pii).
- Ortaq core, label, bundle, search, pii modulleri; yañı sınavlar: `tests/fff-r8.test.mjs`.

### 7.1.4 — 12 Oktyabr 2026
- Sürüm ve soñki yañartma tarihı ilovada körsetile (alt bilgi).

### 7.1.3 — 11 Oktyabr 2026
- Iris demo malümat toplamı endi klassik 150 satırnı ihtiva ete (evelki 20 edi).
- Tizüv başlıq hücresiniñ herhangi bir yerine basıp işleye (yalıñız adğa degil), `aria-sort` bar ve klaviaturadan çalışa; cins saylağıcı tizmey.
- Asimmetriya tüzetmesi: tüzetilgen formula endi standartlaştıruvda nüfus standart ayrılmasını qullana (scipy `skew(bias=False)` ile tekşerilgen).
- Standart ayrılma 7 tilniñ cümlesinde "(n−1)" (nümune) olaraq işaretlene.
- CSP: `connect-src 'none'` (ilova hiç bir ağ talebi yapmay).

### 7.1.2 — 11 Oktyabr 2026
- Emniyet: hesaplanğan sütun öz ifade değerlendirgiçini qullana (`eval`/`new Function` yoq); CSP endi skriptler içün `'unsafe-eval'` ve `'unsafe-inline'` ihtiva etmey (script-src SHA-256 heş ile), `worker-src` ise `'none'`. Bar olğan formulalarnıñ davranışı ayrıdır (25 ifade üzerinde tekşerilgen).
- Formulalar: yañı `floor`, `ceil`, `exp`, `log10`, `sin`, `cos` fonksiyaları, `pi` sabiti ve `a>b?x:y` üçlü operatorı, ipucı 7 tilde yañartılğan.
- Qolaylıq: sekmeler endi klaviaturadan gezilebile (Tab, oqlar, Home/End, Enter/Boşluq), ARIA rolleri `tablist`/`tab`/`tabpanel` ile.
- Basma: yalıñız faal panelni qaldıra basma üslübi.

### 7.1.1 — 11 Oktyabr 2026
- Qolaylıq: h1 serlevası, bas saha (main), til saylağıcı ve tema töğmesi içün etiketler, bildirimler içün vaziyet saası; axe tekşerüvi bozuqlıqsız.
- Korrelyatsiyalar sekmesi: añlatıcı efsane ve eñ küçlü sütun çifti, 7 tilniñ cümlesinde.
- Sürüm v7.1.1'ge yañartıldı.

## Lisenziya

MIT — LICENSE dosyasına baqıñ

## Müellif

Alexio — Alexandru-Ionuț Chiuță, bağlantı: alexio@trom.tf
