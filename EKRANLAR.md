# Ekran karşılaştırması

25 Aralık 2026 · Pull&Bear Türkiye · Web Programlama

## Denetimin kapsamı

37 yerel sayfa tarayıcıda açıldı. Dinamik sayfalarda örnek bağlantılar kullanıldı. [Ders uygulaması](http://127.0.0.1:3000) için ayrıca 128 ürün, 15 kategori görünümü, 8 marka ve 4 kampanyanın HTML çıktıları incelendi. Aynı şablondan gelen farklı kayıtlar ayrı sayfa dosyası sayılmadı.

**Görsel** satırlarında herkese açık hedef ekran veya ilgili bileşen tarayıcıda incelendi. **Kısmi** satırlarında ilgili menü, kısayol veya aynı işlevin başka bir görünümü incelendi. **Yerel** satırlarında projenin kendi ekranı denendi. Bu son gruptaki hedef ekranın görünümü doğrulanmadı. Hiçbir etiket piksel eşitliğini ifade etmez.

Ölçüm örnekleri masaüstünde 1130 × 720, telefonda 390 × 844. Masaüstünde ürün fotoğrafı, bilgi ve seçim alanları yan yana, telefonda fotoğraf ve satın alma sırası alt alta incelendi. Tablet kontrolü önceki sürümün liste düzenini de kapsar. Her sayfanın her cihaz ve her kullanıcı durumunda yan yana görüntüsü alınmadı.

16 satırda hedefin ekranı veya ilgili bileşeni görüldü. 9 satırda kısmi karşılaştırma yapıldı. 12 satır yalnız yerel test içeriyor. Ayrıca 23 pencere ve ara durum aşağıda listeleniyor.

## 37 sayfa

| No | Yerel rota | Karşılaştırma | İncelenen davranış ve fark |
|---|---|---|---|
| 01 | / | Görsel | İki vitrinli açılış korundu. [Türkiye girişinde](https://www.pullandbear.com/tr/) doğrudan kadın koleksiyonuna geçiş de gözlendi. |
| 02 | /kadin | Görsel | [Kadın vitrini](https://www.pullandbear.com/tr/kadin-n6417), kolaj, yeni ürünler geçişi, seçim kartları ve bülten. Ders fotoğrafları farklı. |
| 03 | /erkek | Görsel | [Erkek vitrini](https://www.pullandbear.com/tr/) üst görseli ve alt koleksiyonlar kontrol edildi. Canlı kampanya sırası değişebilir. |
| 04 | /kategori/[slug] | Görsel | [Yeni ürünler](https://www.pullandbear.com/tr/kadin/yeni-urunler-n6491) için başlık, dört ve iki sütun, görünüm, filtre ve karttan ekleme. Ödevde sayfalama var. |
| 05 | /arama | Görsel | [Ürün listesi](https://www.pullandbear.com/tr/erkek/giyim/stwd-n7564) üstündeki aramadan jean arandı. Açılışta altı öneri sütunu, sonuçlarda beş sütun, telefonda iki sütun. Öneriler yerel veriden gelir. |
| 06 | /urun/[id] | Görsel | [Etek örneğinde](https://www.pullandbear.com/tr/aynal%C4%B1-pullu-mini-etek-l07385385?cS=808&pelement=777458288) galeri, bilgi, seçenekler, ölçü, kargo ve mobil sıra incelendi. Hedefteki yedi kareye karşı ders kataloğunda en az iki fotoğraf var. |
| 07 | /markalar | Yerel | Ders verisindeki sekiz markayı tek ekranda açan dizin. |
| 08 | /marka/[slug] | Görsel | [STWD](https://www.pullandbear.com/tr/erkek/giyim/stwd-n7564) için özel başlık ve yatay kategori geçişleri. Artı ve eksi ek kategorileri açıp kapatır. Diğer markalar aynı ızgarayı kullanır. |
| 09 | /kampanya/[slug] | Görsel | [Kampanyalar](https://www.pullandbear.com/tr/kadin/kampanyalar-n6492) şeridi, eski fiyat, kırmızı indirim alanı ve ürün sayısı. Tutarlar ve kampanya kuralları örnektir. |
| 10 | /magazalar | Görsel | [İstinye mağaza detayı](https://www.pullandbear.com/tr/en/stores-locator/istanbul/istinye-s5382) İngilizce görünümünde bölümler, saatler ve harita sekmesi incelendi. Ödevde konum şematiktir, iletişim ve stoklar örnektir. |
| 11 | /hakkimizda | Görsel | [Şirket](https://www.pullandbear.com/tr/page/company.html) düzeninde yarım sayfa görsel, solda büyük başlık, aşağıda tarihçe ve bilgi bağlantıları. Metin kısaltıldı. |
| 12 | /yardim | Görsel | [SSS](https://www.pullandbear.com/tr/faqs.html) üstünde arama, sekiz kategori, fiş, iptal, iade ve takip bağlantıları. Soru havuzu örnektir. |
| 13 | /hizmetler | Görsel | [Hizmetler](https://www.pullandbear.com/tr/page/services.html) ekranında iki sütun, hediye kartı ve bakım bölümleri. Örnek simgeler ve açıklamalar sınırlı. |
| 14 | /magaza-fisi | Görsel | [Fiş başlangıcı](https://www.pullandbear.com/tr/faqs-self-service-n7648?option=FAQS-SS-OPCION-TICKET-TIENDA&origin=help) üç bilgi satırı ve arama düğmesi. PB10001 örnek kodu denenir. Gerçek fiş ve kart verisi istenmez. |
| 15 | /uygulama | Görsel | [Tanıtım sayfası](https://www.pullandbear.com/tr/pullandbear-uygulamasini-indir-n7396) merkez başlığı ve beş fotoğraflı ilk ekran. [App Store](https://apps.apple.com/tr/app/pull-bear/id388614277) ve [Google Play](https://play.google.com/store/apps/details?id=com.inditex.pullandbear) resmî dış bağlantılardır. Tanıtım slaytları sınırlı. |
| 16 | /cerez-politikasi | Kısmi | Alt menü, yerel veriler ve tercih merkezine geçiş. Eğitim uygulamasının işleyişini anlatır. |
| 17 | /yapay-zeka | Kısmi | Alt menüden kullanılan örnek görseller ve ders projesine ait açıklama açılır. |
| 18 | /iletisim | Kısmi | SSS içindeki destek seçenekleri ayrı sayfada örneklendi. Sohbet, e-posta veya WhatsApp ile dışarı mesaj gönderilmez. |
| 19 | /gizlilik | Kısmi | Alt bilgi ve giriş ekranından ders verilerinin saklanmasına ilişkin açıklamaya geçilir. |
| 20 | /iade | Kısmi | [İade yardımından](https://www.pullandbear.com/tr/faqs.html) örnek sürece uyarlama. Cayma bilgisi, sipariş seçimi ve talep onayı var. |
| 21 | /kosullar | Kısmi | Alt bilgiden açılan eğitim koşulları. Ticari sözleşme kurulmaz. |
| 22 | /hediye-karti | Görsel | [Hediye kartı](https://www.pullandbear.com/tr/hediye-karti-n7599) oluşturma, etkinleştirme, bakiye. Örnek değerler sekmede saklanır. Banka veya kart kodu istenmez. |
| 23 | /teslimat | Kısmi | Ürün sayfasındaki teslimat sekmesine göre gönderi açıklaması. Ücret ve süreler örnektir. |
| 24 | /giris | Görsel | [Oturum açma](https://www.pullandbear.com/tr/login.html) ekranında iki sütun ve e-posta adımı. Ödevin Firebase hesabı e-posta ve parola kullanır. QR, Apple, Google ve Facebook yalnızca görsel önizlemedir. |
| 25 | /kayit | Yerel | Ad, e-posta, parola ve onay alanları. Hedefte yeni kullanıcı oluşturulmadı. |
| 26 | /sifremi-unuttum | Yerel | Sıfırlama formu. Bulutta e-postanın alıcıya teslimi denenmedi. |
| 27 | /favoriler | Kısmi | Hedefin boş istek çekmecesi ve yeni liste giriş çağrısı görüldü. Bağımsız favoriler sayfası ve üyeye ait listeler yerelde hazırlandı. |
| 28 | /sepet | Kısmi | Hedefin boş çekmecesi, kalem ve üç sütunlu önerileri incelendi. Açılır sepetten tam sayfaya geçiş, adet, indirim, toplam ve satın alma düğmesi. Hedefte dolu sepet karşılaştırması sınırlı. |
| 29 | /odeme/adres | Yerel | Örnek adrese geçiş, adres ekleme ve düzenleme. Gerçek mağazaya adres iletilmedi. |
| 30 | /odeme/kargo | Yerel | Standart, hızlı veya mağazadan teslim. Şube seçilene kadar ilerleme kapalı. |
| 31 | /odeme/odeme | Yerel | Test kartı veya cüzdan, deneme kodu ve form kontrolü. Gerçek ödeme yok. |
| 32 | /onay/[id] | Yerel | Oluşturulan örnek siparişin numarası, şube, ürün ve toplamı doğrulandı. |
| 33 | /hesabim | Yerel | Örnek profil ve çıkış. Canlı sitede özel hesap açılmadı. |
| 34 | /hesabim/adresler | Yerel | Adres defteri ve adres penceresi. Yalnız kendi ödev hesabının kayıtları. |
| 35 | /hesabim/siparisler | Yerel | Tüm siparişler, iadeye uygun teslim edilenler ve iptale uygun hazırlananlar. Uygun kayıt yoksa açıklama var. |
| 36 | /hesabim/siparisler/[id] | Yerel | PB10001 için iade penceresi ve vazgeçme, yeni örnek sipariş için iptal onayı denendi. |
| 37 | /hesabim/yorumlar | Yerel | Kişisel değerlendirme listesi. Kullanıcılar birbirlerinin yorumlarını göremez. |

## Pencereler ve ara durumlar

| Ekran | Nerede açılır | Denetim |
|---|---|---|
| Menü | Sol üst simge | Masaüstü sütunlar, mobil arama, koleksiyon geçişleri, promosyonlar ve kapatma karşılaştırıldı. |
| Arama | Üst menü veya telefon menüsü | Öneriler, geçmiş, arama alanı ve sonuçlara geçiş. |
| Filtre | Ürün listesi | Fiyat sırası, beden grupları, renk, tutar, malzeme ve indirim. İlk açılış üstte kalıyor. |
| Satır içi beden | Ürün kartında artı | Seçim, hızlı bakış ve kapatma. Tek bedenli üründe doğrudan ekleme. |
| Hızlı önizleme | Kartın beden alanı veya istek listesi | Ürün galerisinden tam sayfaya geçiş. Ders gereksinimi için korundu. |
| Galeri | Ürün fotoğrafı | Büyük görsel, küçük kareler, mobil noktalar, klavye ve kapatma. |
| Ölçü | Ürün seçim kutusu | Ürün ve vücut sekmeleri, cm ve inç, beden seçimi ve sepete ekleme. Değerler örnektir. |
| Kargo ve iade | Ürün bilgi alanı | Teslimat ve iade sekmeleri. Hizmet ve gerçek ücret doğrulaması yapılmadı. |
| Stok | Ürün bilgi alanı | Beden ve şube araması. Mağazadan canlı stok alınmaz. |
| Mini sepet | Çanta simgesi | Boş sepet, öneriler, dolu sepet, kalemle düzenleme ve isteklere taşıma. |
| İstek listesi | Çanta simgesinin ikinci sekmesi | Kalp, beden seç ve önizleme. |
| Liste işlemleri | İstek listesi sekmesinin altı | Düzenleme, ad değiştirme ve silme. Ana favorilerdeki ürünler ek liste silindiğinde kalır. |
| Yeni liste | Favorilerim yanındaki artı | Misafir için giriş çağrısı ve geri dönme. Üye için isim alanı. |
| Mağaza bilgileri | [İstinye](http://127.0.0.1:3000/magazalar?sube=istinye) içindeki çalışma saatleri | Yedi gün, harita sekmesi, iletişim ve kapatma. |
| Giriş | Ürün değerlendirmeleri | Ziyaretçiye form açılır. Üst hesap simgesi ayrı giriş sayfasına götürür. |
| Adres | Hesap veya ödeme | Ekleme, düzenleme, eksik alan ve kapatma. |
| Sipariş değişikliği | Sipariş detayı | İptal, iade ve vazgeç denendi. |
| Pazar | İlk ziyaret | Türkiye seçiminde oturumluk veya kalıcı hatırlama seçeneği. |
| Konum | Alt bilgi veya pazar kutusu | [Konum ekranı](https://www.pullandbear.com/?select-store=true) ülke, dil, hatırla ve devam alanları. Ödevde Türkiye kataloğu var. Diğer ülke bağlantıları dışarı açılır. |
| Çerez tercihleri | Alt bilgi | Masaüstünde ortalanmış iki sütun, mobilde uyarlanan altı seçenek. Gerçek izleme yok. |
| Erişilebilirlik | Sağ kenar | Yazı boyutu ve kontrast. Hedefin tüm yardımcı araçları kapsanmadı. |
| Bildirim | Favori, giriş ve kayıt işlemleri | Kısa süreli durum mesajları. |
| Hata ve boş liste | Geçersiz adres veya sonuçsuz arama | Beş geçersiz adres 404 verdi. Genel hata için ayrı mesaj var. Gerçek sunucu arızası oluşturulmadı. |

## Tekrar deneme

1. [Kampanyaları aç](http://127.0.0.1:3000/kampanya/indirim). Kategori değiştirip bir renk ve fiyat aralığı uygula. Adres çubuğundaki sorguyu ve sonuç sayısını kontrol et.
2. [Ürün ekranını aç](http://127.0.0.1:3000/urun/1009). Ölçüleri, teslimatı, beden seçimini ve sepetin düzenleme düğmesini dene.
3. [Yardım merkezini aç](http://127.0.0.1:3000/yardim). Mağaza fişi için PB10001 kullan. İade kısayolunda girişten sonra teslim edilmiş örnek siparişe geç.
4. Tam alışveriş akışını [README](README.md) içindeki deneme ile çalıştır. Harici mağazada oturum açma, ödeme veya sipariş işlemi gerekmez.

Bu liste proje ekranlarının denetimidir. Canlı mağazanın üyelik gerektiren adımları, her bölgesel sürümü, dönemsel kampanyaları ve tüm geçici durumları gözlemlenmedi. Ders metinleri, logo gösterimi ve fotoğrafları gereksinim belgesindeki eğitim koşullarına göre düzenlendi.
