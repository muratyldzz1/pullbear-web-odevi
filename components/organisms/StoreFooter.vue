<script setup lang="ts">
const route = useRoute(),
  ui = useUiStore()
const socials = [
  ['TikTok', 'https://www.tiktok.com/@pullandbear'],
  ['Instagram', 'https://www.instagram.com/pullandbear'],
  ['Facebook', 'https://www.facebook.com/pullandbear'],
  ['X', 'https://twitter.com/pullandbear'],
  ['YouTube', 'https://www.youtube.com/pullandbear'],
  ['Spotify', 'https://open.spotify.com/user/pull_and_bear'],
  ['Pinterest', 'https://www.pinterest.com/pullbear/'],
]
</script>
<template>
  <footer>
    <div v-if="route.path !== '/'" class="footgrid">
      <section>
        <b>Yardım</b><NuxtLink to="/yardim">Sıkça sorulan sorular</NuxtLink
        ><NuxtLink to="/iade">İade talebinin işlenmesi</NuxtLink
        ><NuxtLink to="/uygulama">Uygulamayı indir</NuxtLink
        ><NuxtLink to="/hediye-karti">Hediye kartı</NuxtLink
        ><NuxtLink to="/magaza-fisi">Mağaza fişi</NuxtLink
        ><NuxtLink to="/iletisim">İletişim</NuxtLink>
      </section>
      <section>
        <b>Şirket</b><NuxtLink to="/hakkimizda">Biz kimiz?</NuxtLink
        ><a
          href="https://www.inditexpeople.com/tr/tr/joinus"
          target="_blank"
          rel="noopener noreferrer"
          >Bizimle çalış</a
        ><NuxtLink to="/iade?konu=Nasıl%20iade%20edilir#cayma">Cayma hakkı</NuxtLink
        ><NuxtLink to="/hakkimizda#bilgiler">Resmî bilgiler</NuxtLink
        ><NuxtLink to="/magazalar">Mağazalar</NuxtLink
        ><NuxtLink to="/hizmetler">Hizmetler</NuxtLink>
        <button @click="ui.open('access')" aria-keyshortcuts="Control+F10">Erişilebilirlik</button>
        <NuxtLink to="/?secim=1">Koleksiyon seçimi</NuxtLink>
      </section>
      <section>
        <b>Sosyal Medya</b
        ><a
          v-for="[label, url] of socials"
          :key="label"
          :href="url"
          target="_blank"
          rel="noopener noreferrer"
          >{{ label }}</a
        >
      </section>
    </div>
    <div class="footnote">
      <nav>
        <button @click="ui.open('preferences')">Çerez tercihleri</button
        ><NuxtLink to="/gizlilik">Gizlilik politikası</NuxtLink
        ><NuxtLink to="/kosullar">Satın alma koşulları</NuxtLink
        ><NuxtLink to="/cerez-politikasi">Çerez politikası</NuxtLink
        ><NuxtLink to="/yapay-zeka">Yapay zekâ kullanımı</NuxtLink>
      </nav>
      <button class="row" @click="ui.open('country')">
        <PbIcon name="Globe" :size="20" />Turkey / Türkiye &nbsp; | &nbsp; Türkçe
      </button>
    </div>
    <p class="muted">
      Web programlama dersi · Bağımsız eğitim uygulaması. Gerçek alışveriş yapılamaz.
    </p>
  </footer>
</template>
<style scoped>
.footgrid {
  grid-template-columns: repeat(3, 1fr);
  padding-left: 9vw;
}
.footgrid b {
  font-size: 14px;
  margin-bottom: 9px;
}
.footnote nav {
  display: flex;
  gap: 12px 0;
  flex-wrap: wrap;
}
.footnote nav > * {
  padding: 0 11px;
  border-right: 1px solid #999;
}
.footnote nav > *:first-child {
  padding-left: 0;
}
footer p {
  margin-top: 22px;
  font-size: 11px;
}
@media (min-width: 741px) {
  footer {
    padding: 0 0 20px;
    font-size: 12px;
  }
  .footgrid {
    display: grid;
    justify-content: center;
    grid-template-columns: auto auto auto;
    gap: clamp(32px, 4.4vw, 80px);
    padding: 38px 24px 68px;
    border-color: #efefef;
    color: #505050;
  }
  .footgrid section {
    gap: 18px;
  }
  .footgrid b {
    font-size: 13px;
    margin-bottom: 6px;
    color: #000;
  }
  .footnote {
    padding: 16px 24px;
    border-top: 1px solid #e0e0e0;
    align-items: center;
    justify-content: center;
    gap: 24px;
  }
  footer p {
    margin: 0;
    text-align: center;
  }
}
@media (max-width: 740px) {
  .footgrid {
    padding-left: 0;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .footnote nav > * {
    border: none;
    padding: 0 14px 0 0;
  }
}
</style>
