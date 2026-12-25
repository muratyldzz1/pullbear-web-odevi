<script setup lang="ts">
useMeta('Biz kimiz?', 'Markanın hikâyesi ve bu eğitim projesi.')
const route = useRoute()
const active = ref(0)
onMounted(() => {
  if (route.hash === '#bilgiler') active.value = 3
})
watch(
  () => route.hash,
  (hash) => {
    if (hash === '#bilgiler') active.value = 3
  },
)
</script>
<template>
  <article class="wrap about">
    <nav>
      <h1>Şirket</h1>
      <button
        v-for="(title, i) in ['Konsept', 'Tarihçe', 'Mağazalar', 'Resmî bilgiler']"
        :key="i"
        :aria-pressed="active === i"
        @click="active = i"
      >
        {{ title }}
      </button>
    </nav>
    <section>
      <template v-if="active === 0"
        ><PbTitle>Biz kimiz?</PbTitle><img src="/img/hero0.webp" alt="Örnek kadın koleksiyonu" />
        <p>
          Bu bağımsız sınıf çalışması, Pull&amp;Bear Türkiye’nin koleksiyonlarını ve alışveriş
          ekranlarını inceliyor.
        </p>
        <PbLink to="/markalar">Koleksiyonlar</PbLink></template
      >
      <template v-else-if="active === 1"
        ><PbTitle>Tarihçe</PbTitle>
        <h2>1991</h2>
        <p>
          Inditex bünyesinde kurulan Pull&amp;Bear, gençlere yönelik günlük giyim ve sokak modasına
          odaklandı.
        </p>
        <a
          href="https://www.pullandbear.com/tr/page/company.html"
          rel="noopener noreferrer"
          target="_blank"
          class="under"
          >Marka geçmişi</a
        ></template
      >
      <template v-else-if="active === 2"
        ><PbTitle>Mağazalar</PbTitle><PbLink to="/magazalar">Örnek mağazaları incele</PbLink></template
      >
      <div id="bilgiler" v-show="active === 3">
        <PbTitle>Resmî bilgiler</PbTitle>
        <p>Bu ödev marka adına satış, destek veya ödeme işlemi yapmaz. İletişim seçenekleri örnektir.</p>
        <PbLink to="/iletisim">İletişim</PbLink>
      </div>
    </section>
  </article>
</template>
<style scoped>
.about {
  display: grid;
  grid-template-columns: 1fr 3fr;
  gap: 5vw;
}
.about img {
  height: 45vh;
}
.about nav {
  display: flex;
  flex-direction: column;
  align-items: start;
  gap: 23px;
}
.about button[aria-pressed='true'] {
  font-weight: bold;
  text-decoration: underline;
}
@media (max-width: 740px) {
  .about {
    display: block;
  }
  .about nav {
    flex-flow: row wrap;
    gap: 14px;
    margin-bottom: 30px;
  }
}
</style>
