<script setup lang="ts">
useMeta('Yardım', 'Alışveriş, ödeme, teslimat, iadeler ve hesabın hakkında sık sorulan sorular.')
const query = ref('')
const topics = [
  [
    'Alışveriş',
    'Sepet indirimi nasıl uygulanır?',
    'İki üründe %5, üç veya daha çok üründe %10 indirim otomatik olarak uygulanır.',
    '/sepet',
    'Sepetim',
  ],
  [
    'Ödeme',
    'Siparişi nasıl tamamlarım?',
    'Adres ve kargo seçtikten sonra test cüzdanını veya test kartını seç. Örnek kod 123456. Bu işlem ücret almaz.',
    '/odeme/adres',
    'Teslimat bilgileri',
  ],
  [
    'Teslimat',
    'Kargom ne zaman gelir?',
    'Standart teslimat için 3–5, hızlı teslimat için 1–2 iş günü gösterilir. Gönderiler örnektir.',
    '/teslimat',
    'Gönderi ücretleri',
  ],
  [
    'İade ve değişim',
    'Nasıl iade yaparım?',
    'Teslim edildi durumundaki örnek siparişi açıp iade talebi oluştur. Yeni bir beden için ayrı sipariş verebilirsin.',
    '/iade',
    'İade adımları',
  ],
  [
    'Hesabım',
    'Siparişimi nereden takip ederim?',
    'Giriş yaptıktan sonra Siparişlerim sayfasında ürünlerini ve son durumu görebilirsin.',
    '/hesabim/siparisler',
    'Siparişlerim',
  ],
  [
    'Ürün',
    'Bedenimi nasıl seçerim?',
    'Ürün detayındaki beden rehberinde ölçülerini karşılaştır. Stokları mağaza ve bedene göre inceleyebilirsin.',
    '/magazalar',
    'Mağazalar',
  ],
  [
    'Hediye kartı',
    'Kartımın bakiyesini nerede görebilirim?',
    'Hediye kartı sayfasında örnek bir kart oluştur. Etkinleştirdikten sonra bakiyeyi kontrol edebilirsin.',
    '/hediye-karti',
    'Hediye kartı işlemleri',
  ],
  [
    'Hesabım',
    'Şifremi unuttum, ne yapabilirim?',
    'Giriş ekranındaki şifre sıfırlama bağlantısını kullan. Yerel örnek hesapta e-posta gönderilmez.',
    '/sifremi-unuttum',
    'Şifremi unuttum',
  ],
  [
    'Ürün',
    'Bir ürünü nasıl temizlerim?',
    'Her ürünün etiketini kontrol et. Bakım rehberinde sık kullanılan yıkama ve kurutma işaretleri açıklanıyor.',
    '/hizmetler#bakim',
    'Bakım rehberi',
  ],
]
const normalize = (s: string) =>
  s
    .trim()
    .toLocaleLowerCase('tr')
    .replaceAll('ı', 'i')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
const matching = computed(() =>
  topics.filter((row) => normalize(row.slice(0, 3).join(' ')).includes(normalize(query.value))),
)
</script>
<template>
  <article class="info narrow">
    <PbTitle>Yardım</PbTitle>
    <FormField
      v-model="query"
      label="Sıkça sorulan sorularda ara"
      type="search"
      placeholder="Örneğin kargo veya beden"
    />
    <p v-if="!matching.length" role="status">
      Bu konuda sonuç yok. <button class="under" @click="query = ''">Aramayı temizle</button>
    </p>
    <SectionFold v-for="[topic, title, answer, url, link] in matching" :key="title" :title="title">
      <b>{{ topic }}</b>
      <p>{{ answer }}</p>
      <PbLink :to="url">{{ link }}</PbLink>
    </SectionFold>
    <div class="between links">
      <PbLink to="/hizmetler">Hizmetler</PbLink><PbLink to="/iletisim">Bize ulaş</PbLink>
    </div>
  </article>
</template>
<style scoped>
.links {
  margin-top: 26px;
}
</style>
