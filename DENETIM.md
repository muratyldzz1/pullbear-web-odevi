# Teslim öncesi denetim

25 Aralık 2026 · Pull&Bear Türkiye · Web Programlama

**Sonuç** — Sayısal eşikler ve zorunlu çekirdek ekran listesi karşılandı. Hedefin bütün ekranlarında birebir eşleşme, öğrenci onayı ve uzak depo paylaşımı henüz doğrulanmadı.

## 1. Belgedeki alt sınırlar

| Madde | Asgari | Projede | Kontrol |
|---|---:|---:|---|
| Sayfa dosyası | 15 | 32 | Her dinamik dosya bir kez sayıldı. |
| Layout | 4 | 4 | Mağaza, giriş, hesap ve ödeme iskeletleri |
| Atom / molekül / organizma | 15 / 12 / 8 | 17 / 15 / 19 | Dosyalar, kullanım yerleri ve katman bağımlılıkları incelendi. |
| Pinia / composable / middleware | 5 / 6 / 3 | 5 / 6 / 3 | Kaynak klasörleri |
| Dinamik rota | 4 | 6 | Kategori, ürün, marka, kampanya, sipariş, onay |
| SSR / SSG / CSR | 6 / 4 / 2 | 10 / 8 / 14 | Üretim HTML’i, statik dosyalar ve README eşleştirildi. |
| Merkezi tip ve arayüz | 12 | 16 | types/index.ts |
| Express GET uçları | 12 | 14 | Sağlık ve toplu katalog uçları dahil. İki uçta birleşik filtre, sıralama ve sayfalama denendi. |
| Ürün / kategori / marka | 100 / 10 / 8 | 128 / 14 / 8 | JSON kimlikleri ve ürün ilişkileri kontrol edildi. |
| Firestore koleksiyonu | 4 | 6 | Yerel Firebase deneyinde örnek kullanıcı ve PB10001 siparişi doğrulandı. |
| Ekran boyutu | 3 | 3 | Mobil, tablet, masaüstü tarayıcı görünümleri |
| Form | 4 | 4 | Giriş, kayıt, adres, ödeme alanları ve hata mesajları |
| Git geçmişi | 50 | 63+ | Denetim öncesinde 63 kayıt vardı. Aynı gün oluşturuldu. |
| Yapay zekâ günlüğü | 10 | 16+ | Aynı konuşmadan iş adımları ve düzeltmeler, AI-LOG.md |

## 2. Çalışma ve belgeler

- **Teknoloji.** Nuxt 3, Vue 3, Composition API, Pinia, Express ve Firebase istemci kodu var. 89 Vue dosyasında TypeScript ile script setup kullanılıyor. Strict etkin. TS ve Vue kaynaklarında açık any bulunmadı.
- **Çekirdek kapsam.** Belgenin 7. bölümündeki alışveriş, ödeme, kimlik, hesap, bilgi ve hata ekranlarının karşılıkları var. Mini sepet, mobil menü, filtre, adres, giriş, hızlı önizleme ve toast kaynak kodda bulunuyor. Siteye özgü ek ekranların tümüyle eşleştiği varsayılmamalı.
- **Üretim kontrolü.** TypeScript, altı Vitest testi, 14 API ucu, generate ve build başarılı. 32 sayfa dosyası için çıktı türü, herkese açık HTML'lerde başlık, açıklama ve Open Graph alanları denetlendi. 128 ürün, 15 liste, 8 marka ve 4 kampanya bağlantısının sunucu çıktısı kontrol edildi. Bunlar 155 adres, 32 ayrı sayfa dosyası içindeki farklı kayıtlardır. Beş geçersiz adres 404 verdi. Sonuçsuz aramada boş durum mesajı çıktı.
- **Tarayıcı.** Önceki görsel testlerde aramadan siparişe kadar deneme yapıldı. Giriş yapılmışken ürün sayfasındaki ilk yükleme uyumsuzluğu giderildi. Her kullanıcı durumunun her ekran boyutunda konsol denetimi yapılmadı. Son kampanya metni değişikliği HTTP ve kaynak kontrolleriyle doğrulandı.
- **Kurulum.** Temiz bir kopyada npm install ve üretim derlemeleri denendi. Son denetimde mevcut bağımlılıklarla Nuxt tipleri yeniden üretildi. README'de npm install ve npm run dev adımları yer alıyor.
- **Teslim içeriği.** README, PLAN, AGENTS, AI-LOG, .env.example, örnek JSON, iki sayfalık rapor ve 3 dakika 12 saniyelik sessiz, açıklamalı ekran görüntüsü videosu mevcut. Hedef ile proje yan yana gösteriliyor. Sunum görüntüleri son kampanya metni değişikliğinden önce kaydedildi.

## 3. Açık kalan konular

1. **Öğretim üyesi ve Git.** Site seçimi için öğretim üyesi onayı doğrulanmadı. Git geçmişi ve yedeği yerel. GitHub veya GitLab bağlantısı ile öğretim üyesine özel erişim ayrıca gerekiyor. Genel yayın yapılmadı.
2. **Firebase.** Varsayılan açılışta anahtarlar boşsa tarayıcı depolaması kullanılır. Firebase'i göstermek için JDK 21 ve Firebase CLI ile npm run demo:firebase komutu kullanılabilir. Auth ve Firestore emülatörlerinde başka kullanıcı ve oturumsuz okuma reddedildi. Canlı bulut yapılandırması ve e-posta gönderimi denenmedi.
3. **Görsel benzerlik ve kapsam.** Ülke seçimi Türkiye ile sınırlı. Hediye kartı sadece önizleme sunuyor. İletişim sayfası yardım bağlantılarına yönlendiriyor. 80 üründe ikinci görüntü yakın plan, dört ürün kaydında bağlantılı renk seçeneği var. Yorumlar kullanıcıya özel. Tüm kampanyalar, ara durumlar ve pencerelerin birebir kopyası doğrulanmadı.
4. **Etik ve metinler.** Hedeftekiyle aynı kalan üst şerit metni değiştirildi. Teslim uygulamasının kataloğunda örnek görseller kullanılıyor. Hedef logolu ve fotoğraflı ayrı yerel önizleme teslim için uygun değildir. Hedef ekranları videoda karşılaştırma amacıyla gösterilir.
5. **Öğrenci sorumluluğu.** Öğrencinin her commit öncesinde bağımsız test yaptığı, kodu açıklayabildiği veya elle değişiklik yaptığı doğrulanamaz. Gerçek denemeleri günlüğe kaydetmek ve canlı değişiklik çalışmak gerekir. SAVUNMA.md örnekleri içerir.

Bonus için Vitest, klavye odağı, hareket azaltma ve erişilebilirlik seçenekleri mevcut. Lighthouse puanı ölçülmedi. Çoklu dil, karanlık tema ve canlı yayın yapılmadı. Bunlar belgedeki asgari eşikler arasında yer almıyor.
