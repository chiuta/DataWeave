# DataWeave

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 8.4.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tablo verilerini doğrudan tarayıcıda görselleştirmek ve analiz etmek için bir atölye.

**Canlı uygulama:** https://chiuta.github.io/DataWeave/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

DataWeave, CSV, TSV, JSON ve Excel (.xlsx) dosyalarını keşfetmek için tek dosyalık bir HTML uygulamasıdır: tablo, istatistikler, grafikler, pivot tablo ve korelasyonlar. Uygulamanın kendi ifadesiyle gazeteciler, araştırmacılar ve öğretmenler için tasarlanmıştır; verileriniz cihazınızda kalır.

## Özellikler

- Dosyayı sürükleyerek, "Dosya seç" ile veya "Veri yapıştır" ile (CSV, TSV, JSON) yükleme; üç demo veri kümesi: Iris (çiçekler, klasik 150 satır), Avrupa Şehirleri, Aylık Satışlar.
- Tablo sekmeleri (başlık hücresinin herhangi bir yerine tıklayarak veya addaki Enter/Space ile sıralama), İstatistikler, Grafikler, Pivot, Korelasyonlar.
- Birden çok filtre ("+ Ekle", "Tümünü temizle").
- Veri araçları: yinelenenleri kaldırma, boşlukları kırpma, hesaplanan sütun, sütunları yeniden sıralama ve gizleme.
- Grafikler: çubuk, çizgi, dağılım, histogram, kutu grafiği, ısı haritası, pasta; toplulaştırmalar (toplam, ortalama, medyan, sayı, minimum, maksimum, standart sapma), sütuna göre renk, Top-N, yatay, değer etiketleri, yığılmış.
- Regresyon (doğrusal, logaritmik, üstel, kuvvet, 2. ve 3. dereceden polinom), güven ve tahmin aralıkları (%90/95/99), normal eğri, ortalama/medyan, hareketli ortalama.
- Satırlar, isteğe bağlı sütunlar, değer ve toplulaştırma ile pivot; CSV dışa aktarma.
- Pearson veya Spearman korelasyonları, SVG/PNG dışa aktarma ile.
- "Oturumu kaydet" / "Oturumu yükle"; istatistikleri, JSON ve CSV'yi dışa aktarma; grafikler SVG veya PNG olarak.
- Aritmetik işleçler, karşılaştırmalar, üçlü işleç ve işlevlerle (sqrt, log, log10, abs, round, floor, ceil, min, max, pow, exp, sin, cos, pi) hesaplanan sütun; `eval` kullanılmadan değerlendirilir.
- Açık/koyu tema (☾ düğmesi) ve 7 dilde arayüz: English, Română, Français, Italiano, Español, Português, Deutsch.
- **Excel içe aktarma, `.xlsx` / `.xlsm` (8.1.0):** bir çalışma kitabını sürükleyin veya seçin; ilk *görünür* sayfa okunur, formüller son hesaplanan değerlerini gösterir, tarihler hücre stillerinden algılanır. Tamamen tarayıcıda, kompakt bir okuyucuyla okunur (ZIP için `DecompressionStream`, XML için `DOMParser`); kütüphane yok, ağ yok. Parola korumalı dosyalar desteklenmez.
- **Eski Excel `.xls` (Excel 97-2003, BIFF8) (8.2.0):** elle yazılmış bir OLE2/BIFF8 okuyucusuyla okunur (ilk görünür sayfa, metin, sayılar, RK, mantıksal değerler, önbelleğe alınmış formül değerleri, sayı biçimlerinden tarihler, 1900/1904 sistemleri). **Okunmayanlar:** parolayla şifrelenmiş dosyalar (açık mesaj), BIFF2-5 dosyaları (Excel 95 ve öncesi; açık mesaj), makro/grafik sayfaları. Yalnızca LibreOffice'in ürettiği dosyalarla (`MS Excel 97` filtresi) sınandı, **Microsoft Excel'in kendisinin yazdığı dosyalarla sınanmadı**; şifrelenmiş/BIFF5 durumları tek bir baytı düzenleyerek simüle edildi (yalnızca algılama).
- **Parquet `.parquet` (8.2.0):** düz tablolar (liste/harita/yapı yok), v1 ve v2 veri sayfaları, PLAIN, sözlük ve RLE (mantıksal) kodlamaları, **sıkıştırmasız, SNAPPY ve GZIP** sıkıştırma. Türler: mantıksal, int32/int64 (tam, BigInt ile), float/double, metin, tarih, zaman damgası (ms/µs/ns, UTC olarak gösterilir), decimal, INT96. **Okunmayanlar (açık mesaj):** ZSTD/LZ4/BROTLI/LZO sıkıştırması, DELTA_* ve BYTE_STREAM_SPLIT kodlamaları, iç içe sütunlar, şifrelenmiş dosyalar. pyarrow 26'nın yazdığı dosyalarla sınandı (Spark/DuckDB/Hive çıktısıyla değil); dosyanın tamamı belleğe okunur (akış yok).
- **Performans testi (8.1.0):** `tests/perf.test.mjs` sayfada sentetik CSV'ler (8 sütun) üretir ve yüklemeyi ile sekme geçişini ölçer. Çok yüksek yüke sahip paylaşımlı 2 vCPU'lu bir kapsayıcıda gösterge niteliğinde çalıştırma (load average ≈ 37, yani bunlar üst sınırlardır; kendi makinenizde tekrarlayın): 50,000 satır (2.4 MB) ≈ 7 sn yükleme; 200,000 satır (9.8 MB) ≈ 15 sn; 500,000 satır (24.9 MB) ≈ 32 sn, JS belleği yaklaşık 290 MB; İstatistikler ve Korelasyonlar sekmeleri satırlarla kabaca doğrusal büyür. **Ayrıştırma ve tür çıkarımı ana iş parçacığında çalışır (henüz Web Worker veya akış yok - planlandı)**, bu yüzden büyük bir dosya yüklenirken sayfa yanıt vermez.
- Sayı ayrıştırmada hızlı bir yol (özdeş sonuçlar, testle 9,000 dizgi üzerinde kontrol edildi) ve bırakma alanındaki `.xlsx` notu.
- Grafikleri SVG/PNG olarak dışa aktarma zaten vardı ("⬇ SVG" / "⬇ PNG").

## Yeni özellikler (7.2.0)

- **İlgiye göre tablo araması** (BM25, yazım hatası toleransı, aksanlar yok sayılır), tabloda elle sıralama yokken; gösterge "· ilgiye göre" yazar. En fazla 20000 satıra uygulanır; bu sınırın üzerinde eski sözcüğü sözcüğüne arama kalır.
- **"Kişisel veriler"**: görünür hücreleri yerel olarak tarar (e-posta, telefon, IBAN, CNP, kart, IP, sırlar; isteğe bağlı olarak adlar/adresler, çok sayıda yanlış pozitifle), eşleşmelerin bir tablosunu gösterir ve maskelenmiş değerlerle (tam veya kısmi değiştirme) bir CSV dışa aktarır. Sonuçlar gösterge niteliğindedir: eşleşme olmaması verilerde kişisel bilgi bulunmadığını garanti etmez.
- Ortak "fff-kit" modülleri dahildir (altbilgideki sürüm şeffaflık iletişim kutusunu açar); uygulama depolama kullanmaz, bu yüzden yedekleme iletişim kutusunun kaydedecek bir şeyi yoktur.
- Yeni metinler 7 arayüz dilindedir; **çeviriler anadili konuşanlarca denetlenmemiştir.**

## Kullanım kılavuzu

1. Dil menüsünden dili seçin.
2. "Yeni veri" altında bir CSV/TSV/JSON dosyasını sürükleyin, "Dosya seç" veya "Veri yapıştır"a basın (ardından "Yükle"); ya da bir demo veri kümesi seçin.
3. Tablo sekmesinde başlığa tıklayarak sıralarsınız; Filtreler altındaki "+ Ekle" bir koşul ekler (Enter onaylar).
4. "Veri araçları" altında yinelenenleri kaldırabilir, boşlukları kırpabilir, bir "+ Hesaplanan sütun" oluşturabilir veya sütunları yeniden sıralayıp gizleyebilirsiniz.
5. Grafikler'de türü, X ve Y eksenlerini ve toplulaştırmayı seçin, ardından isteğe bağlı olarak regresyonu veya aralıkları seçin; "⬇ SVG" / "⬇ PNG" ile indirin.
6. Pivot'ta satırları, sütunları, değeri ve toplulaştırmayı seçin, ardından "CSV'yi dışa aktar".
7. Korelasyonlar'da yöntemi seçin (Pearson veya Spearman).
8. "Oturumu kaydet" çalışmanızı bir dosyada saklar; "Oturumu yükle" ile devam edersiniz.
9. Esc açık panelleri kapatır (sütun formu, yapıştırma alanı, "Hakkında" penceresi).

## Gizlilik ve ağ

- Uygulama `localStorage`, `sessionStorage` veya IndexedDB kullanmaz ve hiçbir ağ isteği yapmaz (`fetch`, CDN veya harici betik yok). Yüklenen veriler bellekte işlenir ve dışa aktarımlarla kaydettikleriniz dışında yeniden yüklemede kaybolur.
- Yalnızca tıklamayla açılan, Buy Me a Coffee ve chiuta.github.io'ya giden bağlantılar içerir.

## Yerel / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; internet gerektirmez.

## Geçmiş / Değişiklik günlüğü

### 8.2.0 — 2026-10-27
- Eski Excel `.xls` (BIFF8) ve Parquet (düz tablolar; sıkıştırmasız/Snappy/GZIP; PLAIN/sözlük) içe aktarımı, elle yazılmış okuyucularla, kütüphanesiz; okunmayanlar için açık mesajlar. Testler: `tests/xls-parquet.test.mjs` (38 kontrol, LibreOffice ve pyarrow ile yapılmış test dosyaları). Grafikleri SVG/PNG olarak dışa aktarma zaten vardı.

### 8.1.0 — 2026-10-27
- Kompakt, bağımlılıksız bir okuyucuyla Excel içe aktarma (`.xlsx`/`.xlsm`, ilk görünür sayfa).
- README'de gösterge niteliğinde sayılarla `tests/perf.test.mjs` performans testi; sayı ayrıştırmada hızlı yol.
- Yapılmadı: Parquet (planlandı), Web Worker / akış (planlandı), eski `.xls`.
- Zaten var: grafikleri SVG/PNG olarak dışa aktarma. Yeni test: `tests/xlsx.test.mjs`.

### 8.0.0 — 2026-10-26

- **Yeniden üretilebilir not defteri** ("Not defteri" adlı yeni sekme): her filtre, "Yinelenenleri kaldır", "Boşlukları kırp", hesaplanan sütun, tür değişikliği, sütunları gizleme/yeniden sıralama, sıralama ve pivot bir adım olarak kaydedilir. Adımlar devre dışı bırakılabilir, yeniden sıralanabilir, düzenlenebilir (filtre değeri, formül) ve silinebilir; yüklü veriler üzerinde hemen yeniden çalıştırılır.
- **Başka bir dosyaya uygula…**: adımlar başka bir CSV/TSV/JSON üzerinde yeniden çalıştırılır (sütunlar ada göre eşleşir; uygulanmayan adımlar atlanır ve açıklanır). **Not defteri `.json` dışa/içe aktarma** (veri olmadan), **JS betiği dışa aktarma** (Node 18+, bağımlılık yok: uygulamanın kendi işlevlerini gömer, böylece aynı CSV'yi üretir; bir pivot ikinci bir CSV'ye gider) ve **SQL dışa aktarma** (CTE zinciri, PostgreSQL/standart; SQL karşılığı olmayan formüller TODO olarak işaretlenir).
- Düzeltmeler: uygulamanın CSV dışa aktarımları bir `BOM` artı virgülle başlıyordu (boş bir baştaki başlık sütunu); artık yalnızca `BOM`. "Yinelenenleri kaldır" artık ham kaynağı hizalı tutuyor (yinelenenleri kaldırdıktan sonra bir sütunun türünü değiştirmek yanlış değerler veriyordu).
- Sınırlamalar: dosyalar arası birleştirme (join) yok; yüklenen dosyanın metni yeniden çalıştırmalar için sayfa belleğinde kalır (kaydedilmez).

- 7.3.5 — 2026-10-22: fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu
- 7.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600,000 yineleme, clickjacking koruması
- 7.3.2 — 2026-10-22: **düzeltme**: demo veri kümeleri, örnek çipleri, yapıştırma örneği, boş satır/sütun sayaçları ve dil seçici etiketleri artık seçilen dili izliyor.
- 7.3.1 — 2026-10-22: **düzeltme**: sayfa başlığı artık seçilen dili izliyor.
### 7.3.3 — 2026-10-22
- Dosya bilgisinin yanında bir "Bellekteki veri" göstergesi (yüklenen metin boyutu; tarayıcı bildirdiğinde araç ipucunda sekmenin JS belleği), 50 MB üzeri dosyalar için bir uyarı ve dosya okunamazsa bir mesaj.
- Mobil: 12 px'in altında metin yok ve en az 24 px'lik dokunma hedefleri (WCAG 2.5.8).

### 7.2.0 — 14 Ekim 2026
- İlgiye göre tablo araması (FFF.search), elle sıralamayı koruyarak.
- "Kişisel veriler": yerel tarama ve maskelenmiş CSV dışa aktarma (FFF.pii).
- Ortak modüller core, label, bundle, search, pii; yeni testler: `tests/fff-r8.test.mjs`.

### 7.1.4 — 12 Ekim 2026
- Sürüm ve son güncelleme tarihi uygulamada gösteriliyor (altbilgi).

### 7.1.3 — 11 Ekim 2026
- Iris demo veri kümesi artık klasik 150 satırı içeriyor (önceden 20).
- Sıralama başlık hücresinin herhangi bir yerine tıklamayla tetiklenir (yalnızca ada değil), `aria-sort` içerir ve klavyeden çalışır; tür seçici sıralamaz.
- Çarpıklık düzeltmesi: düzeltilmiş formül artık standartlaştırmada anakütle standart sapmasını kullanıyor (scipy `skew(bias=False)` ile karşılaştırıldı).
- Standart sapma 7 dilin hepsinde "(n−1)" (örneklem) olarak etiketlenir.
- CSP: `connect-src 'none'` (uygulama hiç ağ isteği yapmaz).

### 7.1.2 — 11 Ekim 2026
- Güvenlik: hesaplanan sütun kendi ifade değerlendiricisini kullanır (`eval`/`new Function` yok); CSP artık betikler için `'unsafe-eval'` ve `'unsafe-inline'` içermez (script-src SHA-256 özetiyle) ve `worker-src` `'none'` olur. Mevcut formüllerin davranışı özdeştir (25 ifade üzerinde kontrol edildi).
- Formüller: yeni `floor`, `ceil`, `exp`, `log10`, `sin`, `cos` işlevleri, `pi` sabiti ve `a>b?x:y` üçlü işleci; ipucu 7 dilin hepsinde güncellendi.
- Erişilebilirlik: sekmeler artık klavyeyle gezilebilir (Tab, oklar, Home/End, Enter/Space), ARIA rolleri `tablist`/`tab`/`tabpanel` ile.
- Yazdırma: yalnızca etkin paneli tutan bir yazdırma stili.

### 7.1.1 — 11 Ekim 2026
- Erişilebilirlik: h1 başlığı, ana alan (main), dil seçici ve tema düğmesi için etiketler, bildirimler için durum bölgesi; axe denetimi ihlalsiz.
- Korelasyonlar sekmesi: açıklayıcı gösterge ve en güçlü sütun çifti, 7 dilin hepsinde.
- Sürüm v7.1.1'e güncellendi.

## Lisans

MIT — LICENSE dosyasına bakın

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf
