# Pull&Bear Türkiye · Web Programlama dönem projesi

[Pull&Bear Türkiye](https://www.pullandbear.com/tr/) iki parçalı giriş vitrini, yoğun görsel kullanımı, kategorileri, farklı cihazlardaki filtre panelleri ve çok adımlı satın alma akışı nedeniyle seçildi. Bu bağımsız sınıf çalışması yalnızca yerelde kullanılır. Marka ile bağlantısı yoktur. Ödeme, stok, kargo ve iadeler örnektir.

[Sayfa ve pencerelerin karşılaştırması](EKRANLAR.md) · [Teslim denetimi ve açık maddeler](DENETIM.md)

[Herkese açık GitHub deposu](https://github.com/muratyldzz1/pullbear-web-odevi) · [İki sayfalık rapor](rapor.pdf) · [Yapay zekâ günlüğü](AI-LOG.md)

## Türkiye vitrini ve GitHub örneği

UBS sürümünü başlatmak için Node.js 22.18 veya daha yeni bir sürümle `npm ci` ve ardından `npm run dev` çalıştırın. `public/yerel/selection.json` varsa başlatıcı Türkiye paketini kendiliğinden seçer. 71 kadın ve 69 erkek ürünü, 326 farklı fotoğraf, 18 kategori, 8 örnek marka grubu vardır. Fotoğraflar ve vitrinde kullanılan dosyalar önceden yerel olarak kaydedilmiştir. Canlı mağazadan ürün, stok veya ödeme servisi çağrılmaz. 18 Vitest testi arasında bu paketin ürün kimliklerini, farklı fotoğraflarını ve renk bağlantılarını kontrol eden bir test bulunur.

Görsel paketi herkese açık Git deposunun dışında tutulur. GitHub kopyasında 128 ürün, 14 kategori ve 8 marka grubu içeren örnek katalogla 17 Vitest testi çalışır. GitHub kopyasında da Türkiye görsellerini kullanmak için UBS içindeki `Kaynak/public/yerel` klasörünü projenin `public` dizinine kopyalayıp yeniden başlatın. Örnek katalogdaki jean 1.890 TL'dir. Bu sürümde iki adet jean ve hızlı teslimat toplamı 3.690 TL olur. Aşağıdaki hızlı denemede Türkiye paketinin tutarları kullanılır. Katalog değişiminden sonra önizleme kullanacaksanız `npm run build` komutunu yeniden çalıştırın.

## UBS paketini açma

Dış klasörde yalnızca `Kaynak.zip`, `Demo.mp4` ve `GitHub.txt` bulunur. Kaynak arşivini aynı konumda açın. Terminalde `package.json` bulunan `Kaynak` klasörüne geçin. Rapor, teknik belgeler, görseller ve JSON örnekleri bu klasörün içindedir. Git kopyasındaki kısa deneme videosu ve altyazı eski prototipe aittir. Güncel 7 dakika 30 saniyelik sesli sunum yalnızca UBS paketinde yer alır.

## Örnek alışveriş

**Misafir olarak devam et** seçeneği, sepetten giriş ekranına geçildiğinde görünür. Eğitim örneği sabit deneme bilgileri kullanır. Misafir siparişi yalnızca bellekte kalır. Üyelikte adres ve sipariş kayıtları hesapla ilişkilendirilir. **DERS15** deneme kodu bu alışverişte adet indiriminin yerine %15 uygular. Aşağıdaki tutar örneğini denerken kampanya kodunu kaldırın.

## Kurulum

Node.js 22.18 veya üzeri ve npm gerekir. Test ortamında Node.js 24 kullanıldı. Depo kökünde iki komut yeterli.

```sh
npm ci
npm run dev
```

[Mağazayı aç](http://127.0.0.1:3000). Başlatıcı Nuxt için 3000, Express için 3001 portunu kullanır. Ayrı bir API süreci açmayın. Durdurmak için terminalde Ctrl+C kullanın. Derleme, önizleme veya başka mod başlatmadan önce bu iki portu boşaltın.

İkinci bir yerel kopyayı açmak için boş web ve katalog portları seçilebilir. Örneğin macOS ve Linux üzerinde `PORT=3280 PB_API_PORT=3281 npm run dev` ile mağaza `http://127.0.0.1:3280` adresinde açılır. Ders projesinin ilk açılışı için ek ayar gerekmez.

### Bağlantıyı kontrol etme

Giriş ekranı etkin veri kaynağını gösterir. `npm run dev` yapılandırmasız açıldığında tarayıcıda çalışır. Firebase bağlantısını anahtar paylaşmadan denemek için JDK 21 veya üzeriyle `npm run demo:firebase` çalıştırın. Bu komut mağazayı da açar. **Örnek hesapla giriş yap** seçeneğiyle hesabın siparişlerinde **PB10001** kaydını kontrol edin.

### Hızlı deneme

İlk açılışta çerez tercihlerinizi belirleyin. İsteğe bağlı seçenekleri reddetseniz de alışveriş örneğini deneyebilirsiniz. Alt menüde **Koleksiyon seçimi** iki vitrini açar. Konum sorusu yalnızca orada çıkar. Erişilebilirlik seçenekleri alt menüden veya Ctrl+F10 ile açılır. Çerez tercihlerini sayfanın altından tekrar açabilirsiniz.

Boş arama kutusunun sağındaki fotoğraf düğmesi en fazla 10 MB boyutunda bir JPG, PNG veya WebP seçer. Tarayıcı fotoğrafın orta bölgesindeki baskın rengi yerel olarak hesaplar ve renk adıyla katalogda arama yapar. Dosya sunucuya gönderilmez. Bu özellik ürünün modelini tanımaz. Öneriler ders kataloğundan seçilir.

1. **Ara** alanına **jean** yazın. Tüm sonuçları açıp **Kemer köprülü balon baggy jean** (1009) ürününü seçin.
2. Bedensiz eklemeyi deneyin. Uyarıdan sonra 38 bedeni seçin. Ürünü sepete ekleyip **Sepete git** düğmesine basın. Kalem simgesinden adedi iki yapın.
3. Sepette **Siparişi işle** düğmesine basın. Bulut modunda ders için oluşturulan test hesabının e-postasını yazın. **Devam et** düğmesinden sonra parolayı girin. QR ve sosyal girişler görsel önizlemedir. Yerel modda **Örnek hesapla giriş yap** seçeneğini kullanın. Yerel hesap e-postası `demo@example.com`, örnek parola `Demo1234`.
4. Kayıtlı adresi ve hızlı teslimatı seçin. Test cüzdanını, `123456` kodunu ve onay kutusunu kullanın. 5.180 TL tutardan 259 TL düşülüp 99 TL kargo eklendiğinde sonuç 5.020 TL olmalı.
5. Onay ekranından sipariş detaylarına geçin. Hesabım içinde adresleri, yorumları ve siparişleri inceleyin. Hazırlanan sipariş iptal edilebilir. Teslim edilmiş örnek siparişte iade talebi açılabilir. Her iki işlem için onay penceresi vardır.
6. Alternatif olarak adres adımında **Mağaza** veya **Teslimat noktası** seçip **Ara** düğmesine basın. Şube seçmeden sonraki adıma geçilemez. Ücretsiz teslimde mağaza adı hem özette hem sipariş detayında görünür.

## Oturum ve veri saklama

- **Hızlı yerel deneme.** Yapılandırma verilmezse e-posta, profil ve alışveriş verileri yalnızca tarayıcıdaki örnek kayıtlarda saklanır. Bu modda tüm kayıtlar ortak örnek parolayla çalışır ve sıfırlama e-posta göndermez. Gerçek kişisel bilgi, kart veya parola girmeyin.
- **Önceki bulut testi.** Öğrenciye ait ayrı Firebase projesinde e-posta ve şifre ile kayıt, çıkış ve tekrar giriş yapıldı. PB10001 siparişi ve altı belge sunucudan okundu. Misafir sepeti ve favorilerden yapılan deneme, yeni oturumda doğrulandı. Oturumsuz okuma ile başka kullanıcı belgesini okuma ve yazma denemeleri reddedildi. Bağlantı kesilirse web uygulaması hata gösterir. Yerel demo şifresi bulut hesabında çalışmaz.
- **Emülatör ile değerlendirme.** `npm run demo:firebase` Auth ve Firestore emülatörlerini 9099 ve 8080 portlarında başlatır. JDK 21 veya üzeri gerekir. Firebase CLI 14.24.2 bulunamazsa başlatıcı npm üzerinden bu sürümü çalıştırır. İlk kurulum internet gerektirebilir. Test kullanıcısı, PB10001 siparişi ve altı koleksiyon hazırlanır. Oturumsuz okuma, başka bir hesabın siparişini okuma ve değiştirme girişimleri reddedilmelidir. Bu denemelerde görülen `permission-denied` beklenen sonuçtur. Emülatör kapatıldığında bu kayıtlar silinir.
- **Ayrı Firebase projesi.** E-posta/parola sağlayıcısını ve Firestore'u etkinleştirin. Kendi projenizde `firestore.rules` içeriğini uygulayın. `.env.example` dosyasını `.env` olarak kopyalayın, Firebase web uygulamasının dört alanını doldurun ve emülatörü kapalı bırakın. Uygulamayı yeniden başlatın. Kendi test hesabınızı oluşturun. Örnek hesap otomatik olarak bulutta açılmaz. İstemciye servis hesabı veya yönetici anahtarı vermeyin.
- Firestore'da `users`, `carts`, `favorites`, `addresses`, `orders` ve `reviews` koleksiyonlarının her birinde belge kimliği kullanıcının UID değeridir. Kurallar yalnızca sahibinin kendi belgesine erişimine izin verir. Sipariş ve sepet birlikte yazılır. Bir hesap için tek belge yaklaşımı küçük ders veri kümesi içindir.

## Sayfalar ve render seçimi

37 ayrı sayfa, 6 dinamik dosya ve ayrıca `error.vue` bulunur. Rota grupları `nuxt.config.ts` içindeki `routeRules` ile belirlenir. Dinamik parçalarda örneğin `/urun/1009`, `/kategori/yeni`, `/marka/stwd` veya `/kampanya/party` kullanılabilir.

| Rota | Mod | Neden |
|---|---|---|
| / | SSR | Açılışta erkek vitrinine yönlendirir. İki vitrinli seçim ekranı `/?secim=1` adresinde kalır. |
| /kadin | SSR | Güncel kadın kataloğunu getirir. |
| /erkek | SSR | Güncel erkek kataloğunu getirir. |
| /kategori/[slug] | SSR | Paylaşılan URL'nin filtreleri ilk HTML'e yansır. |
| /arama | SSR | Sorgu kutusu, öneriler ve filtreler korunur. İlk sonuçlar sunucudan gelir. |
| /urun/[id] | SSR | Ürün, fiyat ve Open Graph bilgileri sunucuda oluşur. |
| /markalar | SSR | Marka dizini katalogdan gelir. |
| /marka/[slug] | SSR | Marka seçkisi güncellenebilir. |
| /kampanya/[slug] | SSR | İndirim ve koleksiyon listesi değişebilir. |
| /magazalar | SSR | Şehir dizini ve seçili şube API verisinden gelir. [İstinye örneği](http://127.0.0.1:3000/magazalar?sube=istinye) çalışma saatleri, örnek konum ve stok gösterir. |
| /hakkimizda | SSG | Sabit proje tanıtımı. |
| /yardim | SSG | Sık sorulan sorular sabit, açılır alanlar etkileşimli. |
| /hizmetler | SSG | Hizmet bağlantıları ve giysi bakımı rehberi. |
| /magaza-fisi | SSG | Yerel örnek fiş sorgusu. |
| /uygulama | SSG | Mobil kullanım ve mağaza bağlantısı. |
| /cerez-politikasi | SSG | Tarayıcı verileri ve tercihler. |
| /yapay-zeka | SSG | Örnek görseller hakkında bilgi. |
| /iletisim | SSG | Sabit yardım bağlantıları. |
| /gizlilik | SSG | Sabit veri açıklaması. |
| /iade | SSG | Örnek iade koşulları. |
| /kosullar | SSG | Örnek kullanım koşulları. |
| /hediye-karti | SSG | Sabit tanıtım, tutar seçimi tarayıcıda. |
| /teslimat | SSG | Örnek teslimat bilgileri. |
| /giris | CSR | Oturum ve yönlendirme bilgisi tarayıcıda. |
| /kayit | CSR | Hesap formu istemcide doğrulanır. |
| /sifremi-unuttum | CSR | Auth işlemi istemcide yapılır. |
| /favoriler | CSR | Misafire veya kullanıcıya özel liste. |
| /sepet | CSR | Kişisel adet ve fiyat hesabı. |
| /odeme/adres | CSR | Üye adresleri veya sabit misafir örneği ve teslim yeri. |
| /odeme/kargo | CSR | Seçili adres ve sepet gerekir. |
| /odeme/odeme | CSR | Form ve kargo seçimi tarayıcıya özeldir. |
| /onay/[id] | CSR | Hesabın kendi siparişi veya bellekteki son misafir örneği. |
| /hesabim | CSR | Özel profil. |
| /hesabim/adresler | CSR | Kişisel adres defteri. |
| /hesabim/siparisler | CSR | Özel sipariş geçmişi. |
| /hesabim/siparisler/[id] | CSR | Tek sipariş, iptal ve iade işlemleri. |
| /hesabim/yorumlar | CSR | Kişisel değerlendirmeler. |

Tüm sayfalar `useMeta` ile başlık, açıklama ve Open Graph alanlarını tanımlar. Eğitim sürümünde indeksleme kapalıdır. Nuxt hata yüzeyi 404 ve genel hata mesajlarını ayırır. Veri isteyen listeler ve ürün ekranları yükleme, boş sonuç ve yeniden deneme davranışlarını `ContentState` ile paylaşır.

## Klasörler ve sorumluluklar

| Dizin | İçerik |
|---|---|
| components/atoms | 17 küçük görsel öğe. Store ve veri isteği içermez. |
| components/molecules | 15 bileşen. Prop ve olaylarla iletişim kurar. |
| components/organisms | 30 arayüz bölümü. PanelHost, MegaMenu, ProductGrid, PaymentForm ve diğerleri. |
| layouts, pages | default, account, checkout, auth iskeletleri ve dosya tabanlı sayfalar. |
| stores | Pinia ile auth, cart, favorites, catalog ve ui. |
| composables | useProduct, useListing, useCheckout, useDelay, useMeta, useReference, useWishLists. |
| middleware | auth oturum ister, guest üye olmayanları kabul eder, cart sepet ve ödeme sırasını kontrol eder. |
| types, utils, plugins | Ortak TypeScript tipleri, sepet ve giriş kuralları, örnek veriler, Firebase istemci bağlantısı. |
| server-api, server-api/data | Express, arama ve sıralama kodu, products.json ve catalog.json. |
| assets, public | CSS, örnek görseller ve sekme ikonu. |
| scripts, tests | Başlatıcılar, yapısal kontroller, Firebase deneyi ve Vitest testleri. |

Menü, mobil filtreler, mini sepet, adres düzenleme, giriş, hızlı ürün önizleme ve arama panellerini `ui` yönetir. Ayrıca beden rehberi, mağaza stok örneği, çerez, konum, erişilebilirlik ayarları ve bildirimler bulunur. Ürün görselleri büyütülebilir. Sepette İstek listesi sekmesini açın. Kalp simgesiyle ana favorileri, artı düğmesiyle ek listeleri yönetin. Oturumla eşitlenen favoriler Firestore içinde kalır. Ek liste adları ve ürün kimlikleri yalnız bu tarayıcıda, hesaba ve sürüme göre ayrı saklanır.

### Arayüzden kaynak koda

| Denenecek işlem | Kaynakta izlenecek yol |
|---|---|
| Girişte geçersiz e-posta gönderme | `PbInput` ve `PbError` atomlarını `FormField` birleştirir. `AuthForm` bu molekülü kullanır. `pages/giris.vue` formu `auth` düzeninde gösterir. |
| Ürünün bedeni ve adedi | `SizePicker` seçimi, `BasketLine` içindeki `QuantityPicker` ve `stores/cart.ts` üzerinden tutar değişimini izleyin. |
| Ürünleri listeleme | `ProductGrid` içindeki `ItemCard` örneklerini, `useListing` sorgusunu ve Express yanıtını karşılaştırın. |
| Hesap ve satın alma | `auth` kullanıcıyı, `favorites` beğenileri, `catalog` katalog verilerini, `ui` açık paneli, `cart` sepeti yönetir. Ödeme adımlarını `useCheckout` ile `cart` middleware'i birlikte denetler. |

## Yerel API

`http://127.0.0.1:3001` altında 14 GET rotası bulunur. Express örnek katalogda 128 ürün, 14 kategori ve 8 marka sunar. Türkiye paketinde 140 ürün ve 18 kategori vardır. Yerel CORS, 400, 404 ve 500 yanıtları tanımlıdır.

- `/health`, `/catalog`, `/categories`, `/brands`, `/campaigns`, `/banners`, `/stores`
- `/products`, `/search`, `/suggestions`, `/products/:id`, `/products/:id/similar`, `/brands/:slug`, `/campaigns/:slug`

Örnek istek olarak [kadın jean aramasının ikinci sayfasını](http://127.0.0.1:3001/search?q=jean&gender=kadin&sort=asc&limit=2&page=2) açın. Filtreler `q`, `gender`, `category`, `brand`, `campaign`, `color`, `size`, `sort` (asc/desc), `limit` ve `page` alanlarıdır.

## Kontroller

| Komut | İşlev |
|---|---|
| npm test | Örnek katalogda 17, Türkiye paketinde 18 Vitest testi. |
| npm run typecheck | Nuxt ve Express için strict TypeScript. |
| npm run check:delivery | Kaynak belgelerini, iki sayfalık raporu, sayfaları, günlük kayıtlarını ve Vitest sonuçlarını kontrol eder. Video bu komutun dışındadır. |
| npm run check:firebase | Mağazayı açmadan Auth, Firestore, örnek sipariş ve erişim kurallarını yerel emülatörde sınar. |
| npm run check:structure | Dosya sayıları, temel katman denetimi ve JSON ilişkileri. |
| npm run check:api | Geçici portta 14 uç, arama, sıralama, sayfalama, CORS ve hatalar. |
| npm run demo:firebase | Yerel Auth ve Firestore'u test verisiyle çalıştırır. |
| npm run generate | Statik çıktı örneği. 13 bilgi rotası ve altı katalog girişini üretir. |
| npm run build | SSR ve CSR ile statik sayfaları birleştiren üretim derlemesi. |
| npm run preview | En son build çıktısını ve API'yi başlatır. |

Üretim önizlemesi açıkken ikinci terminalden `node scripts/check-render.mjs` komutunu çalıştırın. Dosya ve tablo eşleşmesini, HTML türlerini, statik dosyaları, meta alanlarını ve 404 durumunu kontrol eder.

Tam akışı denemek için `dev` veya `build` ardından `preview` kullanın. `generate` aynı çıktı klasörüne yazdığı için sonrasında `preview` öncesi tekrar `build` çalıştırın. Statik dosyalar tek başına API'yi içermez.

## Kaynaklar ve bilinen sınırlar

- Ekran düzeni için Pull&Bear Türkiye referans alındı. Açık depodaki örnek katalogda özgün örnek veriler, [Unsplash fotoğrafları](FOTOGRAFLAR.md) ile [DummyJSON ürün örnekleri](https://dummyjson.com/products) kullanıldı. Metin biçiminde marka adı gösterilir. Türkiye ürün fotoğrafları öğretim üyesinin 21 Aralık açıklamasına göre UBS paketine eklendi. Uygulama hedef mağazanın logo dosyasını, yazı tipini veya API hizmetlerini kullanmaz.
- Her kampanya, ülke sürümü, yan sayfa ve hesabın tüm durumları için birebir eşleşme doğrulanmadı. Her iki katalogdaki her üründe en az iki farklı fotoğraf vardır. Örnek katalogdaki iki vitrin, 46 giysi görseli ve 80 ek fotoğraf 1080 piksel genişliğindedir. Örnek katalogda [denim ceket](http://127.0.0.1:3000/urun/1002) aynı modelin iki pozuyla gösterilir. 77 üründe ek fotoğraf farklı bir çekimdir ve stil önerisi olarak etiketlenir. Giyim ürünlerinin ek kareleri ürün kimliğiyle `public/gallery` altında tutulur. Dört ürün kaydında bağlantılı renk seçeneği vardır. Beden seçenekleri ürüne göre değişir. Gerçek stok, ödeme, kargo, destek, hediye kartı veya iade hizmeti yoktur. Yorumlar kullanıcıya özeldir.
- Mobil, tablet ve masaüstü tarayıcı boyutlarında kontrol yapıldı. Tüm cihazlarda test yapılmadı. Firebase entegrasyonunun son kontrolü emülatörde yapıldı. Önceki bulut testi yukarıda açıklandı. Şifre sıfırlama e-postasının teslimi denenmedi.
- Kaynak kodu herkese açıktır. Mağaza yerelde çalışır. Öğrenci, Pull&Bear seçiminin öğretim üyesi tarafından onaylandığını bildirdi. Sözlü savunma öğrencinin sorumluluğunda. Kullanım günlüğü [AI-LOG.md](AI-LOG.md), sunum alıştırmaları [SAVUNMA.md](SAVUNMA.md) içindedir.

Yardım ve hizmet gezintisinde [Türkiye SSS](https://www.pullandbear.com/tr/faqs.html) ve [Hizmetler](https://www.pullandbear.com/tr/page/services.html) başlıkları örnek alındı. Bakım işaretlerinin anlamları [GINETEX](https://www.ginetex.net/GB/labelling/care-symbols.asp) ile kontrol edildi.

## Teslim ve sunum

Kaynaklar ve rapor `Kaynak.zip` içindedir. Öğretim üyesinin son açıklamasına göre sunum yaklaşık 7 dakika 30 saniye sürmeli. Hedefle karşılaştırmayı, aramadan siparişe kadar alışverişi ve çalışan ekranların kaynak kodunu birlikte gösterin. Yukarıdaki tabloda Pinia, molekül, sayfa ve layout örnekleri bulunur. UBS sunumunda güncel menü, alışveriş akışı ve sayfa şablonu yerel uygulamadan alınan görüntülerle gösterilir. Mac menü çubuğu ve pencere çerçevesi kurgu sırasında eklendi. `npm run check:delivery -- --video` ayrıca MP4 süresini gösterir ve kısa kaydı işaretler.
