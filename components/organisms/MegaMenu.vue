<script setup lang="ts">
const ui = useUiStore(),
  catalog = useCatalogStore(),
  reference = useReference()
const f = computed(() => '?gender=' + ui.gender)
const packed = useRuntimeConfig().public.reference === 'local'
const extras = ['ayakkabi', 'canta', 'saat', 'gozluk', 'aksesuar']
const cats = computed(() =>
  catalog.data?.categories.filter(
    (c) => packed
      ? !extras.includes(c.slug) &&
        !(ui.gender === 'kadin' ? ['sweatshirt', 'triko'] : ['etek', 'elbise', 'gece']).includes(c.slug)
      : ![
        'ayakkabi',
        'canta',
        'saat',
        'gozluk',
        ...(ui.gender === 'kadin' ? ['pantolon', 'denim', 'aksesuar'] : ['elbise', 'gece', 'etek']),
      ].includes(c.slug),
  ),
)
</script>
<template>
  <div class="menu-mobile-top row">
    <button class="row" @click="ui.open('search')"><PbIcon name="Search" />Ara</button
    ><NuxtLink to="/" aria-label="Ana sayfa" @click="ui.open('')"
      ><PbIcon name="House" :size="21" /></NuxtLink
    ><button aria-label="Kapat" @click="ui.open('')"><PbIcon name="X" :size="20" /></button>
  </div>
  <nav
    class="mega"
    aria-label="Koleksiyon menüsü"
    @click="($event.target as HTMLElement).closest('a') && ui.open('')"
  >
    <section class="gender">
      <NuxtLink
        v-for="g in ['kadin', 'erkek'] as const"
        :key="g"
        :to="'/' + g"
        :class="{ bold: ui.gender === g }"
        @mouseenter="ui.gender = g"
        @focus="ui.gender = g"
        @click="ui.gender = g"
        >{{ g === 'kadin' ? 'KADIN' : 'ERKEK' }}</NuxtLink><NuxtLink to="/marka/stwd">STWD</NuxtLink>
    </section>
    <section>
      <b>ÖNE ÇIKANLAR</b><NuxtLink :to="'/kategori/yeni' + f">Yeni Ürünler</NuxtLink
      ><NuxtLink :to="'/kampanya/party' + f">Party</NuxtLink
      ><NuxtLink :to="'/kampanya/kis' + f">Kış stilleri</NuxtLink
      ><NuxtLink :to="'/kategori/yeni' + f + '&page=2'">Sizin için seçildi</NuxtLink>
    </section>
    <section>
      <b>KOLEKSİYON</b><NuxtLink class="blue" :to="'/kampanya/indirim' + f">Promotions</NuxtLink
      ><NuxtLink v-for="cat in cats" :key="cat.slug" :to="'/kategori/' + cat.slug + f">{{
        cat.name
      }}</NuxtLink
      ><NuxtLink class="blue" to="/kampanya/karistir">Sepette %10’a varan indirim</NuxtLink
      ><NuxtLink to="/marka/pacific-republic">Pacific Republic</NuxtLink
      ><NuxtLink to="/marka/stwd">STWD</NuxtLink>
    </section>
    <section>
      <b>AYAKKABI | ÇANTA</b
      ><NuxtLink
        v-for="cat in catalog.data?.categories.filter(c => extras.includes(c.slug))"
        :key="cat.slug"
        :to="'/kategori/' + cat.slug + f"
        >{{ cat.name }}</NuxtLink
      ><b>ÖZEL SERİLER</b><NuxtLink to="/marka/edition-91">Edition 91</NuxtLink
      ><NuxtLink to="/marka/blue-studio">Blue Studio</NuxtLink><b>DAHA FAZLA</b
      ><NuxtLink to="/markalar">Markalar</NuxtLink><NuxtLink to="/magazalar">Mağazalar</NuxtLink
      ><NuxtLink to="/favoriler">İstek listem</NuxtLink
      ><NuxtLink to="/hediye-karti">Hediye kartı</NuxtLink><NuxtLink to="/yardim">Yardım</NuxtLink>
    </section>
    <section class="menu-pics">
      <NuxtLink to="/kampanya/party"
        ><img
          :src="
            reference
              ? ui.gender === 'kadin'
                ? '/yerel/SRA_HIGHLIGHT_FIESTA3.jpg'
                : '/yerel/CRO_HIGHLIGHT_FIESTA.jpg'
              : '/img/w3.webp'
          "
          alt=""
        />Party</NuxtLink
      ><NuxtLink to="/kampanya/indirim"
        ><img
          :src="
            reference
              ? ui.gender === 'kadin'
                ? '/yerel/SRA_HIGHLIGHT_PROMOCIONES.jpg'
                : '/yerel/CRO_HIGHLIGHT_PROMOCIONES.jpg'
              : '/img/m0.webp'
          "
          alt=""
        />Promotions</NuxtLink
      >
      <NuxtLink to="/hediye-karti"
        ><span class="gift-art">PULL&amp;BEAR<small>E-GIFT CARD</small></span
        >Hediye kartı</NuxtLink
      >
    </section>
  </nav>
</template>
