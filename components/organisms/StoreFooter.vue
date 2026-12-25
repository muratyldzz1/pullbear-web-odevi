<script setup lang="ts">
const ui = useUiStore(),
  route = useRoute(),
  home = computed(() => route.path === '/')
</script>
<template>
  <footer>
    <div v-if="!home" class="footgrid">
      <section>
        <b>YARDIM</b><NuxtLink to="/yardim">Sıkça sorulan sorular</NuxtLink
        ><NuxtLink to="/teslimat">Gönderi</NuxtLink><NuxtLink to="/iade">Değişim ve iade</NuxtLink
        ><NuxtLink to="/hizmetler">Hizmetler</NuxtLink><NuxtLink to="/iletisim">İletişim</NuxtLink>
      </section>
      <section>
        <b>HAKKIMIZDA</b><NuxtLink to="/hakkimizda">Biz kimiz?</NuxtLink
        ><NuxtLink to="/magazalar">Mağazalar</NuxtLink><NuxtLink to="/markalar">Markalar</NuxtLink
        ><NuxtLink to="/hediye-karti">Hediye kartı</NuxtLink>
      </section>
      <section>
        <b>HESABIM</b><NuxtLink to="/hesabim">Kişisel bilgiler</NuxtLink
        ><NuxtLink to="/hesabim/siparisler">Siparişler</NuxtLink
        ><NuxtLink to="/favoriler">İstek listem</NuxtLink><NuxtLink to="/sepet">Sepet</NuxtLink>
      </section>
      <section>
        <b>YASAL BİLGİLER</b><NuxtLink to="/gizlilik">Gizlilik politikası</NuxtLink
        ><NuxtLink to="/kosullar">Satın alma koşulları</NuxtLink
        ><button @click="ui.open('country')">Turkey / Türkiye | Türkçe</button>
      </section>
    </div>
    <div class="footnote">
      <button class="under" @click="ui.open('preferences')">Çerez tercihleri</button
      ><span
        >Web programlama dersi · Eğitim amaçlı bağımsız mağaza simülasyonu. Gerçek alışveriş
        yapılamaz.</span
      >
    </div>
  </footer>
</template>
