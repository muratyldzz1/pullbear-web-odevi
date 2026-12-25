# Ekran karşılaştırması

25 Aralık 2026 · Pull&Bear Türkiye · Web Programlama

## Denetimin kapsamı

37 yerel sayfa tarayıcıda açıldı. Dinamik sayfalarda örnek bağlantılar kullanıldı. [Ders uygulaması](http://127.0.0.1:3000) için ayrıca 140 ürün, 18 kategori görünümü, 8 marka ve 4 kampanyanın HTML çıktıları incelendi. Aynı şablondan gelen farklı kayıtlar ayrı sayfa dosyası sayılmadı.

**Görsel** satırlarında herkese açık hedef ekran veya ilgili bileşen tarayıcıda incelendi. **Kısmi** satırlarında ilgili menü, kısayol veya aynı işlevin başka bir görünümü incelendi. **Yerel** satırlarında projenin kendi ekranı denendi. Bu son gruptaki hedef ekranın görünümü doğrulanmadı. Hiçbir etiket piksel eşitliğini ifade etmez.

Ölçüm örnekleri masaüstünde 1130 × 720, telefonda 390 × 844. Masaüstünde ürün fotoğrafı, bilgi ve seçim alanları yan yana, telefonda fotoğraf ve satın alma sırası alt alta incelendi. Tablet kontrolü önceki sürümün liste düzenini de kapsar. Her sayfanın her cihaz ve her kullanıcı durumunda yan yana görüntüsü alınmadı.

26 satırda hedef ekran, belge düzeni veya ilgili bileşen görüldü. 7 satırda kısmi karşılaştırma yapıldı. 4 satır yalnız yerel test içeriyor. Ayrıca 27 pencere ve ara durum listeleniyor.

Son turda masaüstü ve telefon genişliğinde [Türkiye yardım ekranı](https://www.pullandbear.com/tr/faqs.html), misafir sepeti ve ödeme öncesi adres adımı esas alındı. Dört resmi belgenin ilk sayfası karşılaştırıldı. Eğitim sürümünde bunların karşılığı yazdırılabilir, kısaltılmış HTML sayfalarıdır. Kullanıcı bilgisi isteyen gerçek adımlarda ilerlenmedi. Yerel denemelerde misafir ve üye akışları ayrı çalıştırıldı.

## 37 sayfa

| No | Yerel rota | Karşılaştırma | İncelenen davranış ve fark |
|---|---|---|---|
| 01 | / | Görsel | İki vitrinli açılış korundu. [Türkiye girişinde](https://www.pullandbear.com/tr/) doğrudan kadın koleksiyonuna geçiş de gözlendi. |
| 02 | /kadin | Görsel | [Kadın vitrini](https://www.pullandbear.com/tr/kadin-n6417), kolaj, yeni ürünler geçişi, seçim kartları ve bülten. Ders fotoğrafları farklı. |
| 03 | /erkek | Görsel | [Erkek vitrini](https://www.pullandbear.com/tr/) üst görseli ve alt koleksiyonlar kontrol edildi. Canlı kampanya sırası değişebilir. |
| 04 | /kategori/[slug] | Görsel | [Yeni ürünler](https://www.pullandbear.com/tr/kadin/yeni-urunler-n6491) için başlık, dört ve iki sütun, görünüm, filtre ve karttan ekleme. Ödevde sayfalama var. |
| 05 | /arama | Görsel | [Ürün listesi](https://www.pullandbear.com/tr/erkek/giyim/stwd-n7564) üstündeki aramadan jean arandı. Açılışta altı öneri sütunu, sonuçlarda beş sütun, telefonda iki sütun. Öneriler yerel veriden gelir. |
| 06 | /urun/[id] | Görsel | [Etek örneğinde](https://www.pullandbear.com/tr/aynal%C4%B1-pullu-mini-etek-l07385385?cS=808&pelement=777458288) galeri, bilgi, seçenekler, ölçü, kargo ve mobil sıra incelendi. Hedefteki yedi kareye karşı ders kataloğunda en az iki fotoğraf var. |
| 07 | /markalar | Yerel | Sekiz örnek markanın fotoğraflı dizini ve her birinin ürün sayısı. Hedefte eşdeğer bir marka dizini görülmedi. |
| 08 | /marka/[slug] | Görsel | [STWD](https://www.pullandbear.com/tr/erkek/giyim/stwd-n7564) için özel başlık ve yatay kategori geçişleri. Artı ve eksi ek kategorileri açıp kapatır. Diğer markalar aynı ızgarayı kullanır. |
| 09 | /kampanya/[slug] | Görsel | [Kampanyalar](https://www.pullandbear.com/tr/kadin/kampanyalar-n6492) şeridi, eski fiyat, kırmızı indirim alanı ve ürün sayısı. Tutarlar ve kampanya kuralları örnektir. |
| 10 | /magazalar | Görsel | [İstinye mağaza detayı](https://www.pullandbear.com/tr/en/stores-locator/istanbul/istinye-s5382) İngilizce görünümünde bölümler, saatler ve harita sekmesi incelendi. Ödevde konum şematiktir, iletişim ve stoklar örnektir. |
| 11 | /hakkimizda | Görsel | [Şirket](https://www.pullandbear.com/tr/page/company.html) düzeninde yarım sayfa görsel, solda büyük başlık, aşağıda tarihçe ve bilgi bağlantıları. Metin kısaltıldı. |
| 12 | /yardim | Görsel | [SSS](https://www.pullandbear.com/tr/faqs.html) üstünde arama, sekiz kategori, fiş, iptal, iade ve takip bağlantıları. Soru havuzu örnektir. |
| 13 | /hizmetler | Görsel | [Hizmetler](https://www.pullandbear.com/tr/page/services.html) ekranında iki sütun, hediye kartı ve bakım bölümleri. Örnek simgeler ve açıklamalar sınırlı. |
| 14 | /magaza-fisi | Görsel | [Fiş başlangıcı](https://www.pullandbear.com/tr/faqs-self-service-n7648?option=FAQS-SS-OPCION-TICKET-TIENDA&origin=help) üç bilgi satırı ve arama düğmesi. PB10001 örnek kodu denenir. Gerçek fiş ve kart verisi istenmez. |
| 15 | /uygulama | Görsel | [Tanıtım sayfası](https://www.pullandbear.com/tr/pullandbear-uygulamasini-indir-n7396) merkez başlığı ve beş fotoğraflı ilk ekran. [App Store](https://apps.apple.com/tr/app/pull-bear/id388614277) ve [Google Play](https://play.google.com/store/apps/details?id=com.inditex.pullandbear) resmî dış bağlantılardır. Tanıtım slaytları sınırlı. |
| 16 | /cerez-politikasi | Görsel | [Çerez PDF’si](https://static.pullandbear.net/2/static2/policies/cookies_policy/pullandbear_cookies_policy_TR_tr.pdf) ilk sayfasında küçük başlık, numaralı sorular ve sık metin. Yerel belgede depolama tablosu ve tercih penceresi var. |
| 17 | /yapay-zeka | Görsel | [Yapay zekâ belgesi](https://static.pullandbear.net/2/static2/policies/generative-ai-terms-images/generative-ai-terms-tr_TR.pdf) tek sayfalık, sola hizalı iki kısa bölüm. Örnek çekimler ve proje günlüğü açıklanıyor. |
| 18 | /iletisim | Görsel | [İletişim](https://www.pullandbear.com/TR/tr/contact.html) solda WhatsApp, canlı sohbet ve e-posta, sağda tam yükseklikte çekim. Düğmeler uygulama içi yönlendirme yapar. |
| 19 | /gizlilik | Görsel | [Gizlilik belgesi](https://static.pullandbear.net/2/static2/policies/privacy_policy/pullandbear_privacy_policy_TR_tr.pdf) ilk sayfada altı çizili başlık, iki çizgi arasında özet, beş maddelik liste. Yerel ve Firebase kayıtları için yeniden yazıldı. |
| 20 | /iade | Görsel | [İadeler](https://www.pullandbear.com/tr/faqs.html) altı kategori, iki iade yeri, yan menü ve talep bağlantıları. Gerçek iade yapılmaz. |
| 21 | /kosullar | Görsel | [Satın alma belgesi](https://static.pullandbear.net/2/static2/policies/purchase_conditions/pullandbear_purchase_conditions_TR_tr.pdf) ilk sayfasındaki ortalı başlık, numaralı bölümler ve yazı düzeni incelendi. Metinler ders uygulamasına aittir. |
| 22 | /hediye-karti | Görsel | [Hediye kartı](https://www.pullandbear.com/tr/hediye-karti-n7599) oluşturma, etkinleştirme, bakiye. Örnek değerler sekmede saklanır. Banka veya kart kodu istenmez. |
| 23 | /teslimat | Görsel | [Teslimat](https://www.pullandbear.com/tr/faqs.html) başlığında üç kutu, arama, gezinme yolu, yöntem detayları ve sağda diğer kategoriler. Süre ve ücretler örnek. |
| 24 | /giris | Görsel | [Oturum açma](https://www.pullandbear.com/tr/login.html) ekranında iki sütun ve e-posta adımı. Ödevin Firebase hesabı e-posta ve parola kullanır. QR, Apple, Google ve Facebook yalnızca görsel önizlemedir. |
| 25 | /kayit | Kısmi | Hedefte ortak giriş ve kayıt için ilk e-posta adımı incelendi. İkinci adımda hesap açılmadı. Yerelde parola kuralları, gösterme ve onay eklendi. |
| 26 | /sifremi-unuttum | Kısmi | [Şifre yardımından](https://www.pullandbear.com/tr/faqs.html) e-posta adımına geçildi. Ödevde sıfırlama için ayrı form ve geri dönüş bağlantısı var. Gerçek e-posta teslimi denenmedi. |
| 27 | /favoriler | Görsel | İstek listesi sekmesi, Favorilerim, yeni liste, boş görünüm, üç sütunlu öneriler ve sabit düzenleme düğmesi. Üyeye ait listeler yalnızca yerelde denendi. |
| 28 | /sepet | Görsel | Hedefte geçici ürünle öneriler, satır içi beden, ekleme bildirimi, dolu sepet, kampanya alanı ve işlemi başlatma incelendi. Ürün geri çıkarıldı. Ödevde DERS15 deneme kodu var. |
| 29 | /odeme/adres | Görsel | Misafir adımında üç teslim düğmesi, adrese teslim formu, mağaza ve teslimat noktası araması ile sabit sağ özet karşılaştırıldı. Ödevde misafir bilgileri sabit örnekler, harita şematik. Üye adresleri düzenlenebilir. |
| 30 | /odeme/kargo | Kısmi | Mağaza ve teslimat noktası adres ekranında incelendi. Gerçek mağazaya kişisel bilgi verilmedi. Ayrı kargo sayfası yerel, seçenekler ve fiyatlar örnektir. |
| 31 | /odeme/odeme | Kısmi | [Ödeme yardımı](https://www.pullandbear.com/tr/faqs.html) ve sipariş özeti incelendi. Gerçek kart formuna gidilmedi. Yerel test kartı veya cüzdanla doğrulama yapılır. |
| 32 | /onay/[id] | Yerel | Misafir siparişi 38 beden, %15 indirim ve Kadıköy teslim noktası ile 1.606,50 TL oldu. Gerçek mağazada sipariş verilmedi. |
| 33 | /hesabim | Kısmi | [Hesabım yardımındaki](https://www.pullandbear.com/tr/faqs.html) güncelleme bağlantısı incelendi. Profil, özet ve çıkış yerel hesapta test edildi. |
| 34 | /hesabim/adresler | Yerel | Adres defteri, düzenleme ve silme onayı. Yerel örnekte silmeden vazgeçince adresin korunduğu doğrulandı. |
| 35 | /hesabim/siparisler | Kısmi | [Sipariş takibi yardımında](https://www.pullandbear.com/tr/faqs.html) üye ve misafir yolları incelendi. Ödev hesabında tümü, hazırlananlar ve teslim edilenler filtrelenir. |
| 36 | /hesabim/siparisler/[id] | Kısmi | [İptal ve iade yardımı](https://www.pullandbear.com/tr/faqs.html) ile iş akışı karşılaştırıldı. Özel hesap görünümü doğrulanmadı. PB10001 yerel örneğinde zaman çizelgesi, iade ve vazgeçme kontrol edildi. |
| 37 | /hesabim/yorumlar | Yerel | Kişisel yorumlar, ürün bağlantısı, silme onayı ve boş durum. Hedef hesap sayfası erişilemedi. |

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
| Sepete ekleme onayı | Beden seçimi sonrası | Ürün, fiyat, beden, sepete geçme, doğrudan sipariş adımı ve öneriler. |
| Kampanya | Dolu sepet | Geri dönme, DERS15 ekleme, kaldırma ve toplam. |
| İletişim | Yardım ve iletişim | Konu seçimi ve uygulama içinde yönlendirme. Gerçek mesaj iletilmez. |
| Adres silme | Adreslerim | Onay ve vazgeçme. |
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

## Son demodaki 11 ekran

Aşağıdaki zamanlar 3 dakika 28 saniyelik kayıtta (`Demo.mp4`) sahnenin başladığı saniyeyi gösterir. 1360 × 800 boyutunda örnek hesap ve yerel veri kullanıldı. İlk bölümdeki iki karşılaştırmanın sol tarafı daha önce kaydedilen Pull&Bear Türkiye ekranlarıdır. Sağ taraf ve sonraki tüm uygulama görüntüleri güncel ders sürümüne aittir.

| Zaman | Ekran | Yeni yerel denemede gözlenen sonuç | Karşılaştırma sınırı |
|---|---|---|---|
| 00:26 | Markalar | Sekiz markanın ürün sayılarıyla görsel dizin açıldı. | Hedefte aynı dizin doğrulanmadı. |
| 01:50 | Kargo | Hızlı seçenek toplamı 99 TL artırdı. | Hedefin adres adımındaki seçenekleri biliniyor. |
| 01:57 | Ödeme | Boş form engellendi. Test cüzdanı, kod ve onay ile devam edildi. | Kart veya gerçek ödeme kullanılmadı. |
| 02:16 | Onay | İki ürün için 3.690 TL ve yeni sipariş numarası göründü. | Hedefte sipariş verilmedi. |
| 02:23 | Sipariş detayı | Yeni kayıt yenilemeden sonra da aynı toplamla açıldı. | Gerçek hesapta detay görüntülenmedi. |
| 02:29 | Siparişler | Yeni sipariş ve teslim edilmiş örnek sipariş birlikte listelendi. | Hedefte yalnızca takip yardımı incelendi. |
| 02:36 | Profil | Kişisel bilgiler ve üye kısayolları açıldı. | Gerçek profil kullanılmadı. |
| 02:42 | Adresler | Adres defteri ve kayıtlı adresi düzenleme penceresi açıldı. | Hedefte hesabın adres defteri görülmedi. |
| 02:55 | Yorumlar | Ürün sayfasında yazılan örnek değerlendirme hesapta göründü. | Hedefin yorum geçmişi görülmedi. |
| 03:02 | Kayıt | Ad, e-posta, parola ölçütleri ve onay alanları görüntülendi. | Hedefin ortak e-posta adımından sonra hesap açılmadı. |
| 03:08 | Şifre yardımı | E-posta formu ve girişe dönme bağlantısı görüntülendi. | Hedefte şifre talebi gönderilmedi. |

Telefon (390 × 844) ve tablette (820 × 1060) menü, liste, filtre, ürün ve sipariş geçişleri ayrıca denendi. Üç boyutta kaydedilen 41 görünümde yatay sayfa taşması, tarayıcı hatası veya hidrasyon uyarısı saptanmadı. Bu gözlem yalnızca test edilen akış için geçerlidir.
