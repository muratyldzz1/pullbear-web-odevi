# Teslim öncesi denetim

25 Aralık 2026 · Pull&Bear Türkiye · Web Programlama

**Sonuç** — Sayısal eşikler ve çekirdek ekranlar karşılandı. Öğrenci, Pull&Bear seçiminin onaylandığını bildirdi. Gerçek siteyle tüm ekranların eşleşmesi doğrulanmadı. Öğretim üyesinin özel depo erişimi ve öğrencinin savunması bekliyor.

## 1. Belgedeki alt sınırlar

| Madde | Asgari | Projede | Kontrol |
|---|---:|---:|---|
| Sayfa dosyası | 15 | 37 | Her dinamik dosya bir kez sayıldı. |
| Layout | 4 | 4 | Mağaza, giriş, hesap ve ödeme iskeletleri |
| Atom / molekül / organizma | 15 / 12 / 8 | 17 / 15 / 30 | Dosyalar, kullanım yerleri ve katman bağımlılıkları incelendi. |
| Pinia / composable / middleware | 5 / 6 / 3 | 5 / 7 / 3 | Kaynak klasörleri |
| Dinamik rota | 4 | 6 | Kategori, ürün, marka, kampanya, sipariş, onay |
| SSR / SSG / CSR | 6 / 4 / 2 | 10 / 13 / 14 | Üretim HTML’i, statik dosyalar ve README eşleştirildi. |
| Merkezi tip ve arayüz | 12 | 17 | types/index.ts |
| Express GET uçları | 12 | 14 | Sağlık ve toplu katalog uçları dahil. İki uçta birleşik filtre, sıralama ve sayfalama denendi. |
| Ürün / kategori / marka | 100 / 10 / 8 | 140 / 18 / 8 (Türkiye), 128 / 14 / 8 (örnek) | JSON kimlikleri ve ürün ilişkileri kontrol edildi. |
| Firestore koleksiyonu | 4 | 6 | Emülatörde ve gerçek Firebase projesinde örnek kullanıcı ve PB10001 siparişi doğrulandı. |
| Ekran boyutu | 3 | 3 | Mobil, tablet, masaüstü tarayıcı görünümleri |
| Form | 4 | 4 | Giriş, kayıt, adres, ödeme alanları ve hata mesajları |
| Git geçmişi | 50 | 100+ | Özel depoda geliştirme ve birleştirme kayıtları yer alıyor. Çalışmalar 25 Aralık’ta yoğunlaştı. |
| Yapay zekâ günlüğü | 10 | 42 | Aynı konuşmadan iş adımları ve düzeltmeler, AI-LOG.md |

## 2. Çalışma ve belgeler

- **Teknoloji.** Nuxt 3, Vue 3, Composition API, Pinia, Express ve Firebase istemci kodu var. 105 Vue dosyasında TypeScript ile script setup kullanılıyor. Strict etkin. TS ve Vue kaynaklarında açık any bulunmadı.
- **Çekirdek kapsam.** Belgenin 7. bölümündeki alışveriş, ödeme, kimlik, hesap, bilgi ve hata ekranlarının karşılıkları var. Mini sepet, mobil menü, filtre, adres, giriş, hızlı önizleme ve toast kaynak kodda bulunuyor. Siteye özgü ek ekranların tümüyle eşleştiği varsayılmamalı.
- **Üretim kontrolü.** TypeScript, 18 Vitest testi (örnek katalogda 17), 14 API ucu, generate ve build başarılı. 37 sayfa dosyası için çıktı türü, herkese açık HTML'lerde başlık, açıklama ve Open Graph alanları denetlendi. 140 ürün, 18 liste, 8 marka ve 4 kampanya bağlantısının sunucu çıktısı kontrol edildi. Bunlar 170 adres, 37 ayrı sayfa dosyası içindeki farklı kayıtlardır. Beş geçersiz adres 404 verdi. Sonuçsuz aramada boş durum mesajı çıktı.
- **Tarayıcı.** Önceki görsel testlerde aramadan siparişe kadar deneme yapıldı. Giriş yapılmışken ürün sayfasındaki ilk yükleme uyumsuzluğu giderildi. Her kullanıcı durumunun her ekran boyutunda konsol denetimi yapılmadı. Yeni kontrolde dolu sepetle yenileme, istek listesine taşıma, mağazadan teslim, sipariş iptali ve iade kısayolu da tarayıcıda denendi.
- **Kurulum.** Boş klasörde npm install tamamlandı. Ayrı web ve API portlarıyla npm run dev, generate, build ve preview çalıştırıldı. İlk yüklemedeki port çakışması ve manifest zamanlaması giderildi. Ana sayfa ve ürün açılışı kontrol edildi.
- **Teslim içeriği.** UBS dış klasöründe Kaynak.zip, Demo.mp4 ve GitHub.txt yer alır. README, EKRANLAR, PLAN, AGENTS, AI-LOG, .env.example, örnek JSON, iki sayfalık rapor ve altyazı kaynakların içindedir. Güncel 3 dakika 28 saniyelik sessiz videoda iki yan yana karşılaştırma, arama, ürün, sepet, ödeme, onay ve üye ekranları gösterilir.

Önceki tarayıcı turunda 390, 820 ve 1130 piksel genişlikte görüntüler incelendi. 1002 numaralı ceket, jean araması, STWD ek kategorileri, mini sepet, misafir listesi ve şube bilgi penceresi denendi. Yeni testler 128 fotoğrafın çözünürlüğünü, Türkiye gün değişimini ve STWD sırasını kapsıyor. Görülen bir Vue şablon hatası giderildi ve 105 dosyanın tamamı Vue derleyicisiyle kontrol edildi.

Son kontrolde [ekran tablosu](EKRANLAR.md) güncellendi. Misafir akışı çevrimdışı denendi. Sipariş özetinde promosyon, hızlı kargo ve teslimat noktası kontrol edildi. Özel hesap ekranlarının düzeni gerçek bir hesap ile karşılaştırılmadı.

## 3. Son kontroller

| Alan | Kontrol ve sonuç |
|---|---|
| Kadın ve erkek vitrinleri | Masaüstü referans görüntüleriyle karşılaştırıldı. Erkek koleksiyonundaki kesik üst yazı düzeltildi. |
| Ürün listesi | Kadın yeni ürünler listesinde dört sütun, araç çubuğu ve hızlı bakış kontrol edildi. Fotoğraflar ve bazı kartlar ders sürümünde farklı. |
| Galeri | Yakınlaştırma, ok tuşları, Escape, hızlı bakışta ikinci fotoğraf ve telefon genişliğinde fotoğraf seçimi denendi. |
| Stok | Seçilen 38 beden çekmeceye taşındı. Türkçe karaktersiz ilçe araması için ortak normalleştirme ve test eklendi. |
| Destek | Sekiz yardım kategorisi, fiş sorgusu, örnek fiziksel kart, etkinleştirme ve 1.000 TL örnek bakiye tarayıcıda doğrulandı. |
| Oturum | Giriş formunda yerel ve bulut modları ayrı. Firebase istemcisi ve Pinia ile oturumlar arasında sepet, favori ve sipariş kontrol edildi. |

## 4. Teslimde dikkat edilecekler

1. **Öğretim üyesi ve Git.** Hedef site seçimi öğrenci beyanına göre onaylandı. GitHub bağlantısı dış klasördeki metin dosyasındadır. Öğrencinin talebiyle öğretim üyesi daveti bekletildi. Depo özeldir ve site yayımlanmadı.
2. **Firebase.** Varsayılan açılışta anahtarlar boşsa tarayıcı depolaması kullanılır. Firebase'i göstermek için JDK 21 ve Firebase CLI ile npm run demo:firebase komutu kullanılabilir. Auth ve Firestore emülatörlerinde başka kullanıcı ve oturumsuz okuma reddedildi. Gerçek projede oturum, altı koleksiyon, sepet, favoriler ve örnek sipariş kontrol edildi. Başka kullanıcı adına yazma da engellendi. Şifre sıfırlama e-postasının teslimi denenmedi.
3. **Görsel benzerlik ve kapsam.** Yerel katalog Türkiye ile sınırlı. [Ekran karşılaştırması](EKRANLAR.md) her sayfayı ve pencereleri ayrı listeler. Hediye kartında örnek oluşturma, etkinleştirme ve bakiye sorgulama var. İletişim sayfası yardım bağlantılarına yönlendiriyor. Türkiye paketinde 140 ürünün tamamında farklı en az iki fotoğraf var. Ürünler arasında ortak fotoğraf yok. Bağlantılı renk seçenekleri yalnızca eşleşen ürünler için gösterilir. Yorumlar kullanıcıya özel. Tüm kampanyalar, ara durumlar ve pencerelerin birebir kopyası doğrulanmadı.
4. **Etik ve metinler.** Hedeftekiyle aynı kalan üst şerit metni değiştirildi. Teslim uygulamasının kataloğunda örnek görseller kullanılıyor. Hedef logolu ve fotoğraflı ayrı yerel önizleme teslim için uygun değildir. Hedef ekranları videoda karşılaştırma amacıyla gösterilir.
5. **Öğrenci sorumluluğu.** Öğrencinin her commit öncesinde bağımsız test yaptığı, kodu açıklayabildiği veya elle değişiklik yaptığı doğrulanamaz. Gerçek denemeleri günlüğe kaydetmek ve canlı değişiklik çalışmak gerekir. SAVUNMA.md örnekleri içerir.

Bonus için Vitest, klavye odağı, hareket azaltma ve erişilebilirlik seçenekleri mevcut. Lighthouse puanı ölçülmedi. Çoklu dil, karanlık tema ve canlı yayın yapılmadı. Bunlar belgedeki asgari eşikler arasında yer almıyor.
