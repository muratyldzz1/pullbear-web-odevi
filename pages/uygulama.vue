<script setup lang="ts">
const reference = useReference()
useMeta('Mobil uygulama', 'Mobil mağaza ve koleksiyonlar.')
const photos = reference
  ? ['man','CRO_HIGHLIGHT_FIESTA','woman','SRA_HIGHLIGHT_PROMOCIONES','CRO_HIGHLIGHT_PROMOCIONES'].map(name => '/yerel/' + name + '.jpg')
  : [1, 5, 8, 3, 13].map(n => '/img/m' + n + '.webp')
</script>
<template>
  <article class="app-promo">
    <img v-for="n in photos" :key="n" :src="n" alt="" />
    <section>
      <strong aria-hidden="true">PB</strong>
      <h1>Mobil<br />koleksiyon</h1>
      <p>Yeni ürünleri telefonunda incele, bedenini seç ve favorilerini kaydet.</p>
      <nav aria-label="Resmî uygulamanın mağaza bağlantıları">
        <a
          href="https://apps.apple.com/tr/app/pull-bear/id388614277"
          target="_blank"
          rel="noopener noreferrer"
          ><small>iOS</small>App Store</a
        >
        <a
          href="https://play.google.com/store/apps/details?id=com.inditex.pullandbear"
          target="_blank"
          rel="noopener noreferrer"
          ><small>Android</small>Google Play</a
        >
      </nav>
      <NuxtLink to="/kategori/yeni" class="under">Tarayıcıdan devam et</NuxtLink>
    </section>
  </article>
</template>
<style scoped>
.app-promo {
  isolation: isolate;
  position: relative;
  overflow: hidden;
  display: grid;
  min-height: max(100svh, 640px);
  place-items: center;
  background: #dbdbdb;
  text-align: center;
}
.app-promo img {
  position: absolute;
  width: 14%;
  height: 48%;
  object-fit: cover;
  z-index: -1;
}
.app-promo img:nth-child(1) {
  top: -6%;
  left: 3.5%;
  width: 9%;
  height: 31%;
}
.app-promo img:nth-child(2) {
  top: 41%;
  left: -2%;
}
.app-promo img:nth-child(3) {
  top: 18%;
  left: 13%;
}
.app-promo img:nth-child(4) {
  top: 8%;
  right: 13%;
}
.app-promo img:nth-child(5) {
  top: 23%;
  right: -2%;
  height: 58%;
}
.app-promo strong {
  font-size: 26px;
  letter-spacing: -0.09em;
  border-radius: 10px;
  background: white;
  display: inline-block;
  padding: 8px 11px;
}
.app-promo h1 {
  font-size: 6.1vw;
  line-height: 0.88;
  letter-spacing: -0.06em;
  text-transform: uppercase;
  font-weight: 400;
  margin: 16px 0;
}
.app-promo p {
  font-size: clamp(15px, 1.55vw, 22px);
  line-height: 1.1;
  max-width: 35vw;
  margin: 0 auto;
}
.app-promo nav {
  display: flex;
  gap: 16px;
  justify-content: center;
  margin: 40px 0 16px;
}
.app-promo nav a {
  display: grid;
  min-width: 136px;
  padding: 6px 15px;
  color: white;
  background: #000;
  border-radius: 6px;
  font-size: 19px;
  line-height: 1.12;
}
small {
  font-size: 11px;
}
.app-promo .under {
  font-size: 12px;
}
@media (max-width: 740px) {
  .app-promo {
    min-height: max(100svh, 680px);
  }
  .app-promo h1 {
    font-size: 12vw;
  }
  .app-promo p {
    max-width: 74vw;
  }
  .app-promo nav {
    gap: 8px;
    margin-top: 25px;
  }
  .app-promo nav a {
    min-width: 124px;
    font-size: 16px;
  }
  .app-promo img:nth-child(n) {
    top: auto;
    bottom: -6%;
    width: 29%;
    height: 25%;
  }
  .app-promo img:nth-child(1) {
    top: 0;
    bottom: auto;
    left: 2%;
    height: 17%;
  }
  .app-promo img:nth-child(2) {
    left: 1%;
  }
  .app-promo img:nth-child(3) {
    left: 35%;
  }
  .app-promo img:nth-child(4) {
    right: 4%;
    top: 0;
    bottom: auto;
    height: 17%;
  }
  .app-promo img:nth-child(5) {
    right: 2%;
  }
}
</style>
