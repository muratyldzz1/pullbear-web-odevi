<script setup lang="ts">
useMeta('Mobil uygulama', 'Mobil mağaza ve koleksiyonlar.')
</script>
<template>
  <article class="wrap app-promo">
    <img src="/img/hero1.webp" alt="Mobil koleksiyon" />
    <section>
      <PbTitle>Mağaza cebinde</PbTitle>
      <p>Ürünleri incele, bedenini seç ve favorilerini kaydet.</p>
      <p>
        Bu ders sürümünü telefon boyutunda tarayıcıdan kullanabilirsin. İndirme bağlantısı gerçek
        mağazanın sitesini açar.
      </p>
      <a
        href="https://www.pullandbear.com/tr/descargar-app-pullandbear-n7396"
        target="_blank"
        rel="noopener noreferrer"
        class="btn"
        >Resmî uygulama sayfası</a
      ><NuxtLink to="/kategori/yeni" class="btn outline">Yeni ürünleri keşfet</NuxtLink>
    </section>
  </article>
</template>
<style scoped>
.app-promo {
  display: grid;
  align-items: center;
  grid-template-columns: 1fr 1fr;
  gap: 8vw;
}
.app-promo img {
  height: 60svh;
}
@media (max-width: 740px) {
  .app-promo {
    grid-template-columns: 1fr;
  }
  .app-promo img {
    height: 36svh;
  }
}
</style>
