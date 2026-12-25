# Sözlü savunma için uygulamalı çalışma

Projeyi açın ve bir ürünü aramadan sipariş kaydına kadar izleyin. Her durakta ilgili kodu gösterip sonucu tarayıcıda kontrol edin.

## Bir ürünün izlediği yol

1. `components/organisms/SearchPanel.vue` ve `composables/useDelay.ts` üzerinden önerilerin nasıl geciktirildiğini bulun. Hızlı yazıldığında eski zamanlayıcının hangi satırda temizlendiğini gösterin.
2. `pages/arama.vue` sorguyu `useListing` ile okur. `server-api/catalog.ts` içindeki Türkçe normalleştirmeyi, filtreleri ve fiyat sıralamasını açıklayın. Sayfalama sıralamadan önce yapılsaydı ürünlerin hangi sırada görüneceğini düşünün.
3. `pages/urun/[id].vue` içindeki rota kimliğini ve `useProduct` içindeki anahtarı gösterin. SSR ile gelen ürün ile tarayıcıda açılan kişisel yorum alanının farkını anlatın.
4. `ProductBuy` seçili bedeni `stores/cart.ts` dosyasına geçirir. `utils/basket.ts` içinde aynı ürünün 36 ve 38 bedenlerinin neden iki satır olduğunu açıklayın. İki tane 2.590 TL'lik ürünle indirimi elle hesaplayın.
5. `middleware/auth.ts` oturum açıldıktan sonra dönülecek adresi verir. `middleware/cart.ts` boş sepeti ve sıra dışı ödeme adımlarını engeller. Yeni bir gizli pencerede doğrudan `/odeme/odeme` açın.
6. `composables/useCheckout.ts` sipariş anındaki ürün ve adres bilgilerini alır. Kayıt başarısız olursa yapılan değişikliklerin nasıl geri alındığını gösterin. `utils/cloud.ts` içindeki writeBatch çağrısını bulun.
7. `firestore.rules` dosyasında oturum UID'si ile belge kimliğinin karşılaştırıldığı satırı gösterin. Yalnızca yönlendirme kontrolü yapılsaydı başka birinin verisini kim koruyacaktı?

## Sık sorulan teknik sorular

- **Neden dört layout var?** Mağaza, sade hesap girişi, ödeme özeti ve sol menülü profil farklı ortak iskeletlere ihtiyaç duyuyor. Veri yükleme iskeletin dışında kalıyor.
- **Atomic Design sınırı nerede?** PbInput alanı çizer. FormField etiket ve hata mesajını birleştirir. AuthForm doğrulamayı ve oturumu yönetir. Giriş rotası layout ve middleware seçer.
- **SSR, SSG ve CSR nasıl ayırt edilir?** Ürün başlığı istek sırasında HTML'e yazılır. Yardım dosyası derleme sırasında oluşur. Kişisel sepet ise tarayıcıda yüklendikten sonra görünür. Üretim çıktısında `node scripts/check-render.mjs` ile denetlenebilir.
- **Bulut bağlantısı nasıl gösterilir?** Giriş formundaki Firebase açıklamasını ve örnek test hesabının Siparişlerim bölümünde PB10001 kaydını gösterin. Favoriye bir ürün ekleyip çıkış yapın. Yeni bir oturum açıp ürünün geri geldiğini gösterin. Sunumda parola, .env dosyası veya gerçek kişisel bilgileri göstermeyin.
- **Yapılandırma yoksa ne olur?** Boş ayarlarla başlatılan sürüm yerel tarayıcı depolamasını kullanır. Buluta bağlı sürümde ağ kesintisi olursa hata gösterilir. Otomatik olarak yerel hesaba geçilmez. Emülatör için ayrı komut README içinde.
- **Hangi hatayı yakaladın?** Oturum açıkken ürün yenilemesinde sunucu ve istemci farklı yorum alanları oluşturuyordu. ClientOnly kullanılan kısmı ve firebase.client eklentisindeki ilk yükleme zamanını gösterin.

## Canlı değişiklik alıştırmaları

- Arama gecikmesini 220 ms'den 400 ms'ye çıkarın. Hızlı yazıp önerileri zamanlayın.
- Adet sınırını dokuzdan beşe düşürmek için hem satır birleştirme hem adet değiştirme kodunu inceleyin. İlgili testi yeni sınırla güncelleyip `npm test` çalıştırın.
- Hızlı kargo bedelini değiştirmek için mağaza fiyat hesabını ve kargo seçeneğinin metnini birlikte inceleyin. Tek bir sabitten okumayı deneyin.
- Yeni kategori eklemek için katalog ve ürün JSON dosyalarında aynı slug değerini kullanın. Ardından `npm run check:structure` ve `npm run check:api` çalıştırın.

Bunlar çalışma alıştırmalarıdır. Teslim öncesinde yalnızca gerçekten denediğiniz adımları kendi sözcüklerinizle AI-LOG.md dosyasına ekleyin.

## Yeni ekranlar için alıştırma

- Girişte e-posta doğrulamasından parola adımına geçişi AuthForm içinde gösterin. Kullanıcı giriş yaptıktan sonra iade kısayolunun korunmasını yönlendirme sorgusuyla açıklayın.
- STWD sayfasında tek kategori seçiliyken diğer kategorilerin neden görünür kaldığını ve sayfalamanın ne zaman yapıldığını anlatın.
- Mağazadan teslimi seçip şube seçmeden ödeme adımını deneyin. Sepet deposundaki readyToShip hesabını ve yönlendirme korumasını gösterin.
- Ürünü sepete ekleyip sayfayı yenileyin. Kişisel verilerin sunucu HTML’inden sonra nasıl görüntülendiğini açıklayın. Karşılaştırma sınırlarını [ekran tablosundan](EKRANLAR.md) inceleyin.

## Beş dakikalık kişisel prova

Önce yanıtı kapalı tutun. İlgili dosyayı bulup tahmininizi söyleyin ve uygulamada sınayın. Denemeyi kendi yerel kopyanızda, örnek hesapla yapın.

<details>
<summary>1. İki jean için ödenecek tutar neden 5.020 TL?</summary>

[Sepet kuralları](utils/basket.ts) ve [sepet deposu](stores/cart.ts) üzerinden hesaplayın. İki adet 2.590 TL, 5.180 TL tutar. %5 indirimle 259 TL çıkar. Hızlı teslimat 99 TL ekler. Kampanya kodunu da denerseniz iki indirimin birlikte uygulanmadığını gösterin.
</details>

<details>
<summary>2. Ürün sayfasında ilk HTML nereden geliyor? Siparişim neden farklı?</summary>

[Nuxt kurallarını](nuxt.config.ts) açın. Ürün detayında Express verisi sunucuda alınır. Siparişlerde önce kullanıcı oturumu gerekir. Bu yüzden sipariş gövdesi tarayıcıda hazırlanır. [Yardım](pages/yardim.vue) ise derlemede statik çıktı alır. Derlemeden sonra önizleme açıkken başka bir terminalde <code>node scripts/check-render.mjs</code> ile test edin.
</details>

<details>
<summary>3. Başkasının siparişini görmemi hangi iki katman engelliyor?</summary>

[Oturum kontrolü](middleware/auth.ts) giriş yapmayan kişiyi yönlendirir. Bu tek başına veri koruması sağlamaz. [Firestore kuralları](firestore.rules) istek yapan kullanıcının UID değerini belge kimliğiyle karşılaştırır. Onaylı bir test için yalnızca yerel emülatörü kullanın.
</details>

<details>
<summary>4. Canlı değişiklik olarak hızlı teslimat ücretini 99 TL’den 79 TL’ye indirirsen hangi değerler değişir?</summary>

Önce [sepet deposunda](stores/cart.ts) ve [kargo ekranında](pages/odeme/kargo.vue) ücreti bulun. Hesap ve görünen etiket aynı olmalı. Yeni toplamı 3.670 TL olarak öngörün. İlgili [testleri](tests/cart.test.ts) inceleyin ve <code>npm test</code> çalıştırın. Bu bir alıştırmadır. Ödevdeki özgün senaryo 99 TL kullanır.
</details>

Kendi denemenizi [kullanım günlüğünün](AI-LOG.md) sonuna yazın. Bir hata bulursanız ilk sonucu ve düzeltmenin ardından elde ettiğiniz sonucu ayrı belirtin. Gerçek kullanıcı verisi veya parola kaydetmeyin.
