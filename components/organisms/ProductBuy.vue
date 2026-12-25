<script setup lang="ts">
import type { Product } from '~/types'
const props = defineProps<{ item: Product; quick?: boolean }>()
const ui = useUiStore(),
  fav = useFavoritesStore(),
  cart = useCartStore(),
  catalog = useCatalogStore()
const size = ref(props.item.sizes.length === 1 ? props.item.sizes[0] : ''),
  failed = ref(false)
function add() {
  failed.value = !size.value
  if (!failed.value) cart.add(props.item, size.value)
}
</script>
<template>
  <div class="buy">
    <div class="between">
      <h1>{{ item.name }}</h1>
      <FavoriteButton :active="fav.has(item)" @click="fav.toggle(item)" />
    </div>
    <ProductPrice :price="item.price" :before="item.before" />
    <p>
      {{ item.color }}
      <NuxtLink v-if="item.alternate" class="under" :to="'/urun/' + item.alternate.id">
        / {{ item.alternate.color }}</NuxtLink
      >
      · <span class="muted">REF. {{ item.id }}</span>
    </p>
    <div class="between">
      <strong>Beden seç</strong
      ><button v-if="!quick" class="under" @click="ui.open('sizes')">Beden rehberi</button>
    </div>
    <SizePicker v-model="size" :sizes="item.sizes" /><PbError
      v-if="failed && !size"
      message="Lütfen bir beden seç."
    /><PbButton @click="add">Sepete ekle</PbButton>
    <template v-if="!quick"
      ><SectionFold title="Ürün bilgileri"
        ><p>{{ item.fabric }} · {{ item.color }}. Bakım için iç etiketteki talimatları uygula.</p>
        <PbLink to="/hizmetler#bakim">Giysi bakımı</PbLink> ·
        <PbLink :to="'/marka/' + item.brand">{{
          catalog.data?.brands.find((b) => b.slug === item.brand)?.name
        }}</PbLink></SectionFold
      >
      <SectionFold title="Gönderi ve iade"
        ><PbLink to="/teslimat">Gönderi seçenekleri</PbLink> ·
        <PbLink to="/iade">İade koşulları</PbLink></SectionFold
      >
      <button class="under" @click="ui.showStock(item, size)">
        Mağazadaki stok durumunu gör
      </button></template
    >
  </div>
</template>
