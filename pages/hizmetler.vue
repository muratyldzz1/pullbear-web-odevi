<script setup lang="ts">
useMeta('Hizmetler', 'Mağazalar, hediye kartları ve giysi bakımı.')
const links = [
  ['Hediye kartı', '/hediye-karti'],
  ['Mağaza bul', '/magazalar'],
  ['Teslimat seçenekleri', '/teslimat'],
  ['İade ve değişim', '/iade'],
  ['Sipariş takibi', '/hesabim/siparisler'],
]
</script>
<template>
  <article class="info narrow">
    <PbTitle>Hizmetler</PbTitle>
    <NuxtLink class="list-link between" v-for="[label, to] in links" :key="to" :to="to"
      >{{ label }}<PbIcon name="ChevronRight"
    /></NuxtLink>
    <h2 id="bakim">Giysi bakımı</h2>
    <p>
      Ürün etiketindeki talimatları esas al. İşaretler, hangi işlemlerin kumaşa uygun olduğunu gösterir.
    </p>
    <SectionFold title="Yıkama"
      >Leğen içindeki sayı en yüksek yıkama sıcaklığını gösterir. El işareti bulunan ürünü elde
      yıka.</SectionFold
    >
    <SectionFold title="Kurutma"
      >Kare içindeki daire kurutma makinesini belirtir. Üstü çiziliyse makine kullanma.</SectionFold
    >
    <SectionFold title="Ütüleme"
      >Ütü simgesinde daha az nokta daha düşük sıcaklık anlamına gelir. Üzeri çizilmişse
      ütüleme.</SectionFold
    >
    <PbLink to="/yardim">Sıkça sorulan sorular</PbLink>
  </article>
</template>
<style scoped>
h2 {
  margin: 50px 0 15px;
}
</style>
