# Teslim öncesi denetim

26 Aralık 2026 · Pull&Bear Türkiye · Web Programlama

Öğrenci konu onayını bildirdi. [Git deposu](https://github.com/muratyldzz1/pullbear-web-odevi) herkese açıktır. Sayısal alt sınırlar kaynaklar ve çalışan örneklerle kontrol edildi. Bu denetim video ve sözlü savunmayı kapsamıyor.

## 1. Gereksinim belgesindeki alt sınırlar

| Madde | Asgari | Projede | Kontrol |
|---|---:|---:|---|
| Sayfa dosyası | 15 | 37 | Her dinamik dosya bir kez sayıldı. |
| Layout | 4 | 4 | Mağaza, giriş, hesap ve ödeme iskeletleri |
| Atom / molekül / organizma | 15 / 12 / 8 | 17 / 15 / 31 | Dosyalar, kullanım yerleri ve katman bağımlılıkları incelendi. |
| Pinia / composable / middleware | 5 / 6 / 3 | 5 / 7 / 3 | Kaynak klasörleri |
| Dinamik rota | 4 | 6 | Kategori, ürün, marka, kampanya, sipariş, onay |
| SSR / SSG / CSR | 6 / 4 / 2 | 10 / 13 / 14 | Üretim HTML’i, statik dosyalar ve README eşleştirildi. |
| Merkezi tip ve arayüz | 12 | 17 | types/index.ts |
| Express GET uçları | 12 | 14 | Sağlık ve toplu katalog uçları dahil. İki uçta birleşik filtre, sıralama ve sayfalama denendi. |
| Ürün / kategori / marka | 100 / 10 / 8 | 140 / 18 / 8 (Türkiye), 128 / 14 / 8 (örnek) | JSON kimlikleri ve ürün ilişkileri kontrol edildi. |
| Firestore koleksiyonu | 4 | 6 | Son turda emülatörde PB10001 ve erişim kuralları doğrulandı. |
| Ekran boyutu | 3 | 3 | Mobil, tablet, masaüstü tarayıcı görünümleri |
| Form | 4 | 4 | Giriş, kayıt, adres, ödeme alanları ve hata mesajları |
| Git geçmişi | 50 | 100+ | Herkese açık depoda geliştirme ve birleştirme kayıtları yer alıyor. Çalışmalar 25 Aralık’ta yoğunlaştı. |
| Yapay zekâ günlüğü | 10 | 48 | Aynı konuşmadan iş adımları ve düzeltmeler, AI-LOG.md |

## 2. Çalışan uygulamada yapılan kontroller

- **Derleme ve tipler** · Nuxt 3 ve Vue 3 ile 106 Vue dosyasında TypeScript kullanılıyor. Strict etkin. Açık `any` bulunmadı. Typecheck, generate ve build tamamlandı. Türkiye paketinde 18, örnek katalogda 17 Vitest testi var.
- **Katalog** · Türkiye sürümünde 71 kadın ve 69 erkek ürünü için 326 farklı fotoğraf yerel olarak sunuluyor. 140 ürün, 18 kategori, 8 marka grubu ve 4 kampanya adresinde HTML doğrulandı. Beş geçersiz adres 404 verdi. Eşleşmeyen sorguda boş sonuç mesajı göründü.
- **Tarayıcı** · 31 rotada 390, 820 ve 1280 piksel genişlikte sayfa taşması kontrol edildi. Ayrı oturumda giriş, kayıt ve parola yardımı formları ile hesap koruması denendi. Bu denemelerde JavaScript hatası veya ilk yüklemede Vue eşleşme uyarısı kaydedilmedi.
- **Sipariş** · 1009 kodlu ürünü bedensiz ekleme engellendi. 38 beden iki ürün, adet indirimi ve hızlı kargoyla 5.020 TL tuttu. Test cüzdanıyla işlem tamamlandı. Sipariş, adres ve yorumlar hesap ekranında kontrol edildi. İptal ve iade pencereleri açılıp vazgeçildi.
- **Firebase** · Tarayıcıdaki yerel akış ve emülatör akışı ayrı denendi. Oturumsuz kullanıcıya okuma izni verilmedi. İkinci kullanıcı başkasının siparişini okuyamadı veya değiştiremedi. Son kontrolde bulut projesi kullanılmadı.

## 3. Son kontroller

| Alan | Kontrol ve sonuç |
|---|---|
| Kadın ve erkek vitrinleri | Masaüstü referans görüntüleriyle karşılaştırıldı. Erkek koleksiyonundaki kesik üst yazı düzeltildi. |
| Arama kutusu | 719 × 699 görünümünde üstten 95 piksel, yanlardan 16 piksel uzaklık ve 48 piksel yükseklik ölçüldü. Arama paneli 320 ile 1440 piksel arasında 19 genişlikte yatay taşma göstermedi. Önerilen modeller ve fiyatlar gerçek mağazadan farklı olabilir. |
| İlk ziyaret | 705 × 699 görünümünde çerez paneli 321 piksel, üç düğmenin her biri 40 piksel. Ayarlardan geri dönüş, kabul, ret, yeniden açılış ve seçim ekranındaki konum sorusu denendi. |
| Ürün listesi | Kadın yeni ürünler listesinde dört sütun, araç çubuğu ve hızlı bakış kontrol edildi. Fotoğraflar ve bazı kartlar ders sürümünde farklı. |
| Galeri | Yakınlaştırma, ok tuşları, Escape, hızlı bakışta ikinci fotoğraf ve telefon genişliğinde fotoğraf seçimi denendi. |
| Stok | Seçilen 38 beden çekmeceye taşındı. Türkçe karaktersiz ilçe araması için ortak normalleştirme ve test eklendi. |
| Destek | Sekiz yardım kategorisi, fiş sorgusu, örnek fiziksel kart, etkinleştirme ve 1.000 TL örnek bakiye tarayıcıda doğrulandı. |
| Oturum | Giriş formunda yerel ve bulut modları ayrı. Firebase istemcisi ve Pinia ile oturumlar arasında sepet, favori ve sipariş kontrol edildi. |

## 4. Teslim ve sınırlar

- [Ekran tablosu](EKRANLAR.md) 26 görsel karşılaştırma, 7 kısmi karşılaştırma ve yalnız yerelde denenmiş 4 ekran içeriyor. Gerçek kullanıcı hesabı veya gerçek sipariş gerektiren durumlarda birebir görünüm doğrulanamadı.
- UBS dış klasöründe yalnız `Kaynak.zip`, `Demo.mp4` ve `GitHub.txt` bulunur. [Rapor](rapor.pdf), belgeler, JSON dosyaları ve görseller kaynak arşivindedir. Kaynakta `.env.example` var. Yerel hesap ayarları ve bağımlılık klasörleri dahil edilmedi.
- Depodaki örnek katalogla UBS'deki Türkiye paketi aynı uygulamayı kullanır. Kurulum ve iki katalog arasındaki farklar [README](README.md) içinde açıklanmıştır.
- Öğretim üyesinin 21 Aralık açıklamasında asıl siteye ait veya benzer fotoğraflara izin verildi. Sunumda kod ve arayüzün birlikte gösterilmesi, yaklaşık 7 dakika 30 saniyelik anlatım isteniyor. UBS kaydı 7 dakika 30 saniyedir. Öğrencinin bireysel kod incelemesi ve sözlü savunması ayrıca yapılmalıdır.
