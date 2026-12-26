# Yapay zekâ kullanım günlüğü

**25–26 Aralık 2026 · Web Programlama**

Araçlar arasında Codex, görsel üretimi, PDF metin çıkarımı, tarayıcı, Git, Nuxt derleyicisi, Vitest, Firebase Emulator Suite, ReportLab ve FFmpeg yer aldı. Aşağıdaki görevler aynı konuşmadaki isteklerin alt adımlarıdır. Bağımsız öğrenci istemleri olarak sayılmamalıdır.

### İstemler ve kararlar

Öğrenci Pull&Bear sitesini ders projesi için seçti. “pull and bear sıtesının bırebır aynısı olsun”, “modellerde dırekt pull and bear sıtesındekı modeller olsun” ve “hocanın pdf de yazdıgı herseyı dıkkate sl lutfen” taleplerini iletti. Bu nedenle site görünümü karşılaştırıldı. Teslim uygulamasında örnek veri ve görseller kullanıldı. Hedefe ait ekran görüntüleri demo videosunda karşılaştırma amacıyla yer aldı.

### Çalışma kayıtları

| No | Araç ve alt görev | Değerlendirme ve düzeltme |
|---|---|---|
| 01 | Codex ve PDF okuyucu ile belgedeki sayı ve teslim koşullarını çıkar. | Yalnızca vitrin yeterli değildi. Ödeme adımları, kullanıcı ekranları, hata durumları ve belgeler plana alındı. |
| 02 | Tarayıcıda hedefin kadın, erkek ve yeni ürünler ekranlarını karşılaştır. | Açılış ile liste başlığının farklı davrandığı görüldü. Vitrinlerde duyuru bandı kaldırıldı. |
| 03 | Görsel üretim aracıyla açık havada iki farklı moda portresi ve nötr stüdyo çekimleri hazırla. | Dar fotoğrafların liste kırpımı yüzleri kesiyordu. Dikey odak konumu düzeltildi. Genel katalogda örnek ürün resimleri de kullanıldı. |
| 04 | Codex ile JSON kataloğu ve ortak veri tiplerini oluştur. | 128 ürün, 14 kategori ve 8 marka eşleşti. Görsellerin varlığı ve kimliklerin benzersizliği betikle kontrol edildi. |
| 05 | Express ile filtreleme, arama, sıralama ve sayfalama kur. | Türkçe i ve ı farkı aramayı etkilediği için normalleştirme eklendi. Hatalı sıralama, sayfa ve tekrarlı parametreler 400 ile sınandı. |
| 06 | Arayüzü Atomic Design katmanlarına böl. | Vue derleyicisiyle 89 dosya denetlendi. Alt katmanlarda doğrudan store ve ağ kullanımı için ek kontrol yazıldı. |
| 07 | Pinia misafir sepeti ve üyelik geçişini yönet. | Aynı ürünün farklı bedenleri ayrı kalmalı. Kimlik ile beden birlikte anahtar oldu. Adet sınırı ve iki indirim eşiği Vitest ile sınandı. |
| 08 | Ödeme için adres, kargo, örnek yöntem ve kullanıcı onayını doğrula. | Boş formlar tarayıcıda denendi. 3.780 TL sepet ve hızlı kargo için son toplam 3.690 TL çıktı. Başarısız yazımda sepet geri yükleniyor. |
| 09 | Firebase Auth ve Firestore bağlantısını yerelde dene. | Altı koleksiyona örnek belgeler yazıldı. Başka UID ve oturumsuz okuma reddedildi. Yenileme sonrası PB10001 tarayıcıda görüldü. |
| 10 | Tarayıcıda profil, yorum ve adres penceresini incele. | Adres kartı CSS sınıfı çekmeceyi etkiliyordu. Pencere için ayrı sınıf tanımlandı. |
| 11 | Oturum açıkken doğrudan ürün bağlantısını yenile. | Sunucu giriş düğmesi üretirken istemci yorum formunu açıyordu. SSR oturumu bağlanma sonrasına alındı ve kişisel yorum bölümü ClientOnly ile ayrıldı. Son üretim ekranında uyarı görülmedi. |
| 12 | Telefon, tablet ve masaüstünde ürün listesini dene. | Tablet üç sütun gösterirken düğme dört yazıyordu. Düğme etiketi de kırılım kurallarına bağlandı. |
| 13 | PDF sayısal eşiklerini kaynakla karşılaştır. | İlk kontrolde beş composable vardı. Ürün ve benzer ürün istekleri useProduct içinde toplandı. Son kontrolde altı composable bulundu. |
| 14 | Temiz Git kopyasından npm install, generate ve build çalıştır. | Büyük istemci dosyası uyarısı üzerine Firebase Auth ve Firestore modülleri bölündü. Tekrar derlendiğinde uyarı kalktı. |
| 15 | README ile üretim HTML'ini karşılaştır. | check-render betiği farklı rota örnekleriyle 10 SSR, 8 SSG, 14 CSR sayfasını, genel sayfalarda meta alanlarını ve 404'ü doğruladı. |
| 16 | ReportLab ve FFmpeg ile kısa rapor ve karşılaştırmalı demo hazırla. | Demo, tarayıcı görüntülerinden Türkçe açıklamalarla oluşturuldu. Süresi 3 dakika 12 saniye. Gerçek ödeme veya mağaza hesabı kullanılmadı. |

### Teslim öncesi ikinci kontrol

**17 · Codex, PDF okuyucu, yerel testler.** “hocanın verdıgı pdf dekı herseyı dıkkate alıp yaptın mı gozden kacırdıgın bırsey var mı” sorusu üzerine yedi sayfa tekrar incelendi. Hedef ekranındaki duyurunun ders sürümünde aynı kaldığı görüldü. Codex menüde, şeritte, sepette ve örnek JSON'da kampanya metnini değiştirdi. Oranlar korunarak altı birim testi, derlemeler ve 155 katalog bağlantısı denetlendi. Eksikler ve doğrulama sınırları DENETIM.md dosyasında açıklandı.

### Firebase, galeriler ve arayüz denetimi

**18 · Firebase CLI, Firebase konsolu ve Codex.** “fırebası halledelım” isteğiyle yalnız ödev için bir proje kuruldu. Authentication ilk kullanım ayarı konsoldan tamamlandı ve e-posta ile giriş açıldı. Örnek hesap oluşturuldu. Ayarlar ve parola çalışma ağacının izlenen dosyalarından ayrı tutuldu.

**19 · Codex ve Firebase JS SDK.** Çıkış ve tekrar girişten sonra sunucudan altı belge okundu. PB10001 siparişi bulundu. Oturumsuz okuma, başka kullanıcı adına okuma ve yazma reddedildi. Nuxt istemci eklentisi, Pinia ve Firebase birlikte denenerek misafir sepeti ve favoriler hesaba taşındı. Test sepeti ve favoriler tekrar boşaltıldı.

**20 · Yerleşik görsel üretimi ve Sharp.** “80 üründe ikinci fotoğraf aynı görselin yakın planı” sorunu için kullanılan görsel istemlerinin özeti aşağıdadır.

- Kadın ve erkek seri çekimlerinde yetişkin modellerin giysi sırasını ve renklerini koru. Ceket, tişört, jean ve sweatshirtleri aynı dört sütun ve dört satır düzeninde yandan göster. Nötr stüdyo ışığı kullan.
- Her iki seri için aynı düzeni arkadan görünümle tekrar oluştur. Yazı ve logo ekleme.
- Ek pozlarda ilk iki sıraya kadın ve erkek tişörtlerini, son iki sıraya oturarak ve yürürken gösterilen erkek jeanlerini yerleştir.

Beş görsel tablosundan 80 kare dışa aktarıldı. Ön ve ikinci fotoğraflar birlikte gözden geçirildi. Vitest her ürünün fotoğraf içeriklerini ve 80 yeni dosyanın benzersizliğini denetliyor.

**21 · Tarayıcı ve Codex.** Galeri okları, Escape, mobil seçici, hızlı bakış, kart etkinleştirme, yardım ve stok paneli denendi. İlk kontrolde kadikoy sorgusu sonuç vermedi. Sunucu, mağaza, stok ve yardım için aynı arama normalleştirmesi kullanıldı. Şehir ve yardım araması teste eklendi.

### Ekran karşılaştırması

**22 · Tarayıcı ve Codex.** İstek, tüm sayfaları ve pencereleri Pull&Bear Türkiye ile tek tek karşılaştırmaktı. Ürün fotoğrafı, küçük kareler ve seçimler masaüstünde üç sütuna ayrıldı. Telefonda fotoğrafın altına beden ve satın alma seçenekleri yerleştirildi.

**23 · Codex ve Vitest.** Menü, arama, hızlı ekleme ve sepet kontrolleri yenilendi. Filtrelerin fiyat, malzeme ve promosyon değerleri sonuç sayısına eklendi. STWD kategori şeridi ilk sayfadaki ürünlerle sınırlı kaldığında eksik kategoriler oluşabileceği için seçenekler sayfalama öncesinde hesaplandı. Test eklendi.

**24 · Tarayıcı.** Şirket, hizmetler, uygulama, fiş ve hediye kartı görünümleri incelendi. E-posta adımı ayrı gösterildi. Harici giriş, banka kartı ve mağaza destek bağlantıları eğitim sınırında tutuldu. Gerçek mağaza hesabına girilmedi.

**25 · Codex ve yerel deneme.** Örnek sipariş için mağazadan teslim seçildi. Şube seçimi, ödeme özeti, onay ve iptal sonrasında durum değişimi doğrulandı. Mobil taramada dolu sepetle sayfa yenilendiğinde Vue uyarısı bulundu. Sayaç ve favori işaretleri bağlama sonrasında çizilince uyarı tekrarlanmadı.

**26 · Nuxt ve Node.js.** Karşılaştırma önizlemesi ders derlemesiyle açıldığında statik sayfalarda ders yapılandırması kalıyordu. Başlatıcı iki ortamı ayıracak şekilde güncellendi. Her iki sürümde SSR, SSG ve CSR örneklerinin yapılandırması kontrol edildi. Gerçek proje bilgileri ve test parolası arşive eklenmedi.

**27 · Tarayıcı, PDF ve Codex.** Son karşılaştırmada çerez tercihleri ortada açılan, iki sütunlu bir pencereye dönüştürüldü. İade ve iptal bağlantıları oturum sonrasında uygun siparişleri gösteriyor. 37 rota ve 20 pencere veya durum EKRANLAR.md dosyasında listelendi. Rapor ve videodaki açıklamalar güncellendi. Video önceki geliştirme aşamalarından görüntüler de içerir.

**28 · Codex ve tarayıcı.** “Bütün gerçek site ekranlarının birebir eşleşmesi” talebiyle STWD, arama, istek listesi ve şube bilgileri incelendi. Ek kategori simgesi filtre açıyordu. İkinci bir kategori satırı eklendi. Arama sonucundaki satır sayısı ve kutunun konumu yenilendi.

**29 · Fotoğraf kaynakları ve Vitest.** “Görseller yapay zeka gözüküyor ve kaliteleri çok düşük” geri bildirimi 1002 üzerinden incelendi. İlk dosya yalnız 186 piksel genişliğindeydi. Ödev kuralına uygun örnek çekimler seçildi. Kaynaklar FOTOGRAFLAR.md içinde. Yeni fotoğraflarda 1080 piksel alt sınırı test edildi. Birbirinden farklı kombinler stil önerisi olarak işaretlendi.

**30 · Nuxt ve Vue derleyicisi.** Boş çekmeceler, alt düzenleme düğmesi ve üyelik çağrısı eklendi. Tip denetimi geçmesine rağmen biçimlendirici çok satırlı tıklama olayını geçersiz kılmıştı. Olaylar adlandırılmış işlevlere alındı. Şablonlar derlendi ve misafir işlemleri tekrar denendi. Ek liste verisi yalnız aynı tarayıcıda saklanıyor.

**31 · PDF, tarayıcı ve FFmpeg.** “Hoca ne istemişse dikkat et” isteği üzerine kontrol listesi tekrar tarandı. Şube sayfası, telefon görünümü, yeni fotoğraflar ve sunum dosyaları güncellendi. Hedefteki tüm hesap durumları ve bağımsız öğrenci savunması doğrulanmadı.

**32 · Tarayıcı ve Nuxt.** Kalan ekranların tek tek karşılaştırılması istendi. Gerçek mağazada misafir olarak adres ekranına kadar gidildi. Teslimat noktası ve mağaza araması görüldü. Deneme ürünü sepetten çıkarıldı. Gerçek hesap açılmadı.

**33 · Vue ve Pinia.** Sepet, istek listesi, beden seçimi ve kampanya penceresi güncellendi. Tarayıcı denemesinde aynı etiket iki formda kullanılıyordu. Her örneğe bağımsız kimlik verildi ve kampanya alanının adı tekrar doğrulandı.

**34 · Vitest ve yerel alışveriş.** Kampanya ile adet indiriminin üst üste uygulanmadığı ve parola kurallarının çalıştığı test edildi. Örnek misafir akışında 1.606,50 TL, üye ödeme ekranında 3.690 TL görüldü. Mobilde ve masaüstünde adres, kargo ve sepet incelendi.

**35 · Yardım ve belge düzenleri.** Dört PDF ilk sayfası, iletişim, iade ve teslimat ekranları incelendi. İletişimin ayrı sayfasında yardım kartları yerine iki sütun bulundu. Buna göre görünüm düzeltildi. Kapalı hesap ekranları ve gerçek ödeme doğrulanamadı.

### Güncel teslim

**36 · Codex ve npm.** “Hocanın istediği her şeyi yaptık mı?” sorusu üzerine kaynaklar boş bir dizine açıldı ve bağımlılıklar sıfırdan kuruldu. 17 test, 14 API ucu, derlemeler ve katalog bağlantıları kontrol edildi. README'deki dokuz test ve dokuz statik sayfa bilgileri eskiydi. Sayılar 17 ve 13 olarak düzeltildi.

**37 · Yerel tarayıcı testi ve FFmpeg.** “Eksikleri gider” isteği üzerine mağaza görselleri ile ders uygulamasının güncel ekranları karşılaştırıldı. Yerel deneme hesabında aramadan siparişe kadar akış yeniden yürütüldü. 41 görünümden seçilen ekranlarla 32 sahnelik demo ve altyazı hazırlandı. Gerçek mağazaya giriş veya gerçek ödeme yapılmadı.

**38 · Nuxt ve Vite.** Aynı anda iki geliştirme kopyası çalıştığında canlı yenileme portu çakışıyordu. İlk ayar bağlantıyı düzeltmedi. İkinci denemede TypeScript bir yapılandırma alanını reddetti. Son çözümde yalnızca sunucu derleyicisinin ek WebSocket dinleyicisi kapatıldı. İlk açılışta manifest hazır olmadan yapılan ön yükleme Nuxt'un derleme sonuna bırakıldı. Tip denetimi, geliştirme ve üretim açılışları tekrar sınandı.

**39 · Codex ve teslim kontrolü.** Öğrenci, hedef seçiminin onaylandığını belirtti ve UBS'nin üç dosyalı paket tarifini iletti. Kaynak arşivi, video ve GitHub adresi ayrı tutuldu. `npm run check:delivery` ile dokümanlardaki rota ve test sayıları, video ile altyazı süreleri ve günlük kayıtları karşılaştırılır. Bu kontroller öğrencinin sözlü yeterliliğini ölçmez.

**40 · Türkiye vitrini ve ürün çekimleri.** Öğrenci, öğretim üyesinin görsel açıklamasını iletti. Codex, karşılaştırma listesindeki örnek fotoğrafları ayırdı. Yerel katalogda 128 ürün için kart ve detay pozları ürün referanslarıyla eşleştirildi. Başlık, kart ölçüleri, filtre ve galeri düzenlendi. Listede ve ayrıntıda iki farklı fotoğraf, renk bağlantıları, kategori ve marka sayıları test edildi. Tarayıcıda 1009 numaralı ürün, 38 beden ve deneme sepeti incelendi. Orijinal medyalar yalnız yerel pakete kondu. Mağazanın API'leri kullanılmadı. Gerçek üye ekranları, canlı stok ve bütün ekranların eksiksiz eşleşmesi doğrulanmadı.

**41 · Menü karşılaştırması.** Kadın ve erkek menüleri Türkiye vitriniyle tekrar karşılaştırıldı. Yerel liste, arama ve koleksiyon bağlantıları düzenlendi. Mağazanın tüm stokları örnek katalogda bulunmadığı için bazı bağlantılarda ürün bulunamadığı açıkça belirtilir.

**42 · Kategori kapsamı.** Menü denemesinde seçkide eksik gruplar bulundu. Kadın ve erkek listelerinden 12 ürün ve 28 farklı fotoğraf eklendi. Küçük önizlemeler yerine büyük galeri dosyaları seçildi. Katalogda 140 ürün, 326 farklı fotoğraf ve 18 kategori var. Bağlantı, filtre, galeri ve sayı denetimleri tekrarlandı.

**43 · Son açıklamalar ve kurulum.** Öğrenci, öğretim üyesinin mesajlarının da dikkate alınmasını istedi. Codex, görsel kullanım açıklamasını diğer marka kurallarından ayırdı. Amblem ve dış yazı tipi bağımlılığı kaldırıldı. Emülatörün yanlış katalogdan ürün seçmesi düzeltildi. Örnek giriş ve sipariş, iki hesapla erişim reddi ve altı koleksiyon test edildi.

**44 · Kaynak, rapor ve arşiv.** Öğrenci, video dışında eksiklerin giderilmesini istedi. Codex, Git görünürlüğü ve video süresi konusunda eski belgelerdeki çelişkileri düzeltti. Tarayıcı denemesinde görünüm değişirken erken yapılan ölçümü sayfa yerleştikten sonra tekrarladı. Raporu, mağazanın gerçek üyelik ekranlarıyla karşılaştırılamayan bölümleri açıkça belirterek güncelledi. Önceki kayıt ve altyazı korunuyor.

**45 · Ana sayfa ve yerel pazar.** Öğrenci iki ekran görüntüsüyle açılışın farklı olduğunu ve yerel pazar kutusunun dar kaldığını bildirdi. Codex, Türkiye erkek vitrini ve proje girişinin ayrı rotalar olduğunu belirledi. Açılış rotasını, tablet menüsünü ve görsel oranını düzenledi. 844 piksel genişlikte 370 piksel olan kutu ekranın altına yayıldı. Üretim denemesinde dolu bir katalog portu derlemeyi erken sonlandırdı. Başlatıcı bu durumu artık açık bir hatayla bildiriyor. Bu örnek diğer kampanyaların veya cihazların tamamının eşleştiğini göstermez.

**46 · Arama ve ilk ziyaretteki düğmeler.** Öğrencinin aynı sekmeyle yaptığı karşılaştırmada arama kutusunun çerçevesi, görsel düğmesi, öneri sütunları, fiyat satırı ve ilk açılış penceresi farklıydı. Codex bu öğeleri düzenledi. Arama önerilerini katalog sırasından ayırdı, dosyayı yüklemeden renge göre arama ekledi. Çerez ayarlarından geri dönünce ilk pencerenin kapanmasına yol açan hatayı giderdi. Arama ve konum panelleri ayrı genişliklerde denendi. Görseller ve fiyatlar sınıf kataloğuna aittir.

**47 · Vitrin ve gezinme.** Öğrencinin ekran görüntüsünden sonra Codex, erkek ve kadın sayfalarını mağazanın açık sayfalarıyla karşılaştırdı. Menü çakışması ve kapanınca yeniden açılma giderildi. Vitrin bağlantıları, sayfa sonu, bülten ve erişilebilirlik düzenlendi. Türkiye görselleri sınıf paketinde yerel tutuldu. Ayrı bir tarayıcı testinde menüler, arama, sepet, örnek hesapla sipariş ve onay akışı denendi. Sunumda öğrencinin sesli kaydına Mac pencere görünümü eklenmesi istendi.

**48 · Son sunum ve teslim.** Öğrenci güncel kodun GitHub ile eşitlenmesini ve kaydın yenilenmesini istedi. Codex, yerel örnek alışverişin ekranlarını ve değişen şablon kodunu önceki sesli anlatımın zamanlarına göre düzenledi. Mac pencere çerçevesi sunum için oluşturuldu. Ses kaydı ve Türkiye görselleri UBS paketiyle sınırlıdır.

### Öğrencinin incelemesi

Öğrenci, Pull&Bear seçiminin öğretim üyesi tarafından onaylandığını bildirdi. Yukarıdaki kod değişikliklerini ve denetimleri Codex gerçekleştirdi. Öğrencinin kendi denemesi veya elle yaptığı düzeltme henüz kaydedilmedi.

Bir kontrolü kendiniz yaptıktan sonra tarih, dosya, beklediğiniz davranış, gözleminiz, varsa değişikliğiniz ve tekrar deneme sonucunu kendi sözcüklerinizle ekleyin. [Kısa prova](SAVUNMA.md) için örnek sorular hazırlandı.
