<script setup lang="ts">
const reference = useReference()
useMeta('Yardım', 'Alışveriş, ödeme, teslimat, iadeler ve hesabın hakkında sık sorulan sorular.')
const route = useRoute()
const query = ref('')
onMounted(() => {
  query.value = String(route.query.q || '')
})
const icons = [
  'Store',
  'Package',
  'RotateCcw',
  'Truck',
  'CreditCard',
  'Gift',
  'UserRound',
  'Shirt',
] as const
function category(name: string) {
  if (name === 'Teslimat') return navigateTo('/teslimat')
  if (name === 'İade ve değişim') return navigateTo('/iade')
  selected.value = selected.value === name ? '' : name
}
const selected = ref('')
const categories = [
  'Mağazalar',
  'Teslimat',
  'İade ve değişim',
  'Siparişler',
  'Ödeme',
  'Hediye kartı',
  'Hesabım',
  'Ürün',
]
const topics = [
  [
    'Mağazalar',
    'Mağaza fişimi nasıl bulurum?',
    'Örnek kayıt numaran ile alışverişinin detaylarına ulaşabilirsin.',
    '/magaza-fisi',
    'Fişimi bul',
  ],
  [
    'Mağazalar',
    'En yakın mağazayı nasıl bulurum?',
    'İl ya da ilçeyi yazarak örnek şubeleri listele.',
    '/magazalar',
    'Mağaza ara',
  ],
  [
    'Siparişler',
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
    'Siparişler',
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
const matching = computed(() =>
  topics.filter(
    (row) =>
      (!selected.value || row[0] === selected.value) &&
      normalizeSearch(row.slice(0, 3).join(' ')).includes(normalizeSearch(query.value)),
  ),
)
</script>
<template>
  <article>
    <div class="help-banner">
      <div class="help-img">
        <img v-for="n in [0, 1]" :key="n" :src="reference ? (n ? '/yerel/man.jpg' : '/yerel/woman.jpg') : '/img/hero' + n + '.webp'" alt="" />
      </div>
      <h1>Yardım</h1>
      <label
        ><PbIcon name="Search" :size="20" /><input
          v-model="query"
          @input="selected = ''"
          placeholder="Nasıl yardımcı olabiliriz?"
          type="search"
          aria-label="Yardımda ara"
      /></label>
    </div>
    <div class="help-body">
      <section v-if="!query">
        <h2>
          Kişiselleştirilmiş yardım
          <span class="muted">Hızlı işlem için <PbLink to="/giris">oturum aç</PbLink></span>
        </h2>
        <div class="help-links">
          <NuxtLink to="/magaza-fisi">Mağaza fişi</NuxtLink>
          <NuxtLink to="/hesabim/siparisler?islem=iptal">Sipariş iptali</NuxtLink>
          <NuxtLink to="/hesabim/siparisler?islem=iade">İade işlemleri</NuxtLink>
          <NuxtLink to="/hesabim/siparisler">Sipariş takibi</NuxtLink>
        </div>
      </section>
      <h2>Kategoriler</h2>
      <div class="help-tiles">
        <button
          v-for="(name, i) in categories"
          :key="name"
          :aria-pressed="selected === name"
          @click="category(name)"
        >
          <PbIcon :name="icons[i]" :size="42" />{{ name === 'İade ve değişim' ? 'İadeler' : name }}
        </button>
      </div>
      <h2>{{ selected || 'Sık sorulan sorular' }}</h2>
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
    </div>
  </article>
</template>
<style scoped>
.help-banner {
  position: relative;
  height: 420px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 36px;
}
.help-img {
  position: absolute;
  inset: 0;
  display: flex;
  filter: brightness(0.56);
  background: #333;
  overflow: hidden;
}
.help-img img {
  width: 50%;
  object-position: 50% 25%;
}
.help-banner h1 {
  position: relative;
  color: white;
  font-size: 16px;
  font-weight: bold;
}
.help-banner label {
  position: relative;
  display: flex;
  background: white;
  gap: 14px;
  padding: 15px 18px;
  width: min(655px, 90%);
}
.help-banner input {
  width: 100%;
  font-size: 13px;
}
.help-body {
  width: min(920px, 90%);
  margin: auto;
  padding: 0 0 70px;
}
.help-body h2 {
  margin: 50px 0 24px;
}
.help-body h2 {
  font-size: 15px;
  letter-spacing: 0;
}
.help-body h2 span {
  font-weight: 400;
  font-size: 12px;
  margin-left: 14px;
}
.help-links {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}
.help-links a {
  padding: 12px 22px;
  border: 1px solid #111;
  font-size: 13px;
}
@media (max-width: 740px) {
  .help-links {
    gap: 10px;
  }
  .help-body h2 span {
    display: block;
    margin: 8px 0;
  }
  .help-banner {
    height: 320px;
  }
  .help-banner h1 {
    margin-top: 84px;
  }
}

.links {
  margin-top: 26px;
}
</style>
