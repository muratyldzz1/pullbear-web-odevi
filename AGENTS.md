# Pull&Bear sınıf projesi

- Nuxt 3, Vue 3 Composition API, Pinia, Express + JSON ve Firebase kullan. Tüm Vue dosyaları script setup lang="ts" ile yazılır. strict açık kalır. Açık any kullanma. Ortak tipleri types/ altında tut.
- Bileşenler PascalCase, composable'lar use ile başlayan camelCase, rotalar Türkçe ve kebab-case. Store iş kurallarını görünümden ayır.
- Atomlar en küçük bağımsız elemanlardır. Moleküller atomları prop ve emit ile birleştirir. Bu iki katmanda store, ağ veya üst katman kullanma. Organizmalar akışları yönetir. layouts/ sadece iskelet, pages/ veri ve yönlendirme içerir.
- Dinamik katalog SSR, bilgi SSG, kişisel sayfalar CSR. Yeni sayfayı README ve routeRules ile eşleştir. Boş, yükleniyor ve hata hallerini denetle.
- Gerçek mağaza API'lerini çağırma. Marka varlıklarını, kullanıcı verisini, .env veya gizli anahtarları depoya koyma. Gerçek ödeme, kargo veya açık yayın yapma.
- Büyük değişiklikte planı, ardından AI-LOG.md kaydını güncelle. Küçük, doğrulanmış commit'ler yap. npm test, npm run typecheck, npm run build ve npm run generate çalıştır.
