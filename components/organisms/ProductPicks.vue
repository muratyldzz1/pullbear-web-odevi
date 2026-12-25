<script setup lang="ts">
import type { Product } from '~/types'
defineProps<{ items: Product[]; mode: 'search' | 'cart' | 'favorites'; saved?: string[] }>()
defineEmits<{ save: [item: Product] }>()
const pick = ref(''),
  cart = useCartStore()
function add(item: Product, size: string) {
  pick.value = ''
  cart.add(item, size)
  nextTick(() => document.querySelector('dialog.cart')?.scrollTo(0, 0))
}
const ui = useUiStore(),
  fav = useFavoritesStore()
</script>
<template>
  <div :class="['product-picks', mode]">
    <article v-for="p in items" :key="p.id" @keydown.esc="pick = ''">
      <div class="pick-photo">
        <NuxtLink :to="'/urun/' + p.id" @click="ui.open('')"
          ><PbImage :src="p.images[0]" :alt="p.name" loading="lazy"
        /></NuxtLink>
        <div v-if="pick === p.id" class="pick-size">
          <button v-for="size in p.sizes" :key="size" @click="add(p, size)">{{ size }}</button>
        </div>
      </div>
      <template v-if="mode !== 'search' && p.before > p.price"
        ><s><PbPrice :price="p.before" /></s>
        <div class="discount">
          %{{ Math.round((1 - p.price / p.before) * 100) }}<br /><PbPrice :price="p.price" /></div
      ></template>
      <PbPrice v-else :price="p.price" />
      <div class="pick-controls">
        <FavoriteButton
          v-if="mode !== 'cart'"
          :active="saved ? saved.includes(p.id) : fav.has(p)"
          @click="mode === 'favorites' ? $emit('save', p) : fav.toggle(p)"
        />
        <button
          v-if="mode !== 'favorites'"
          class="icon"
          :aria-label="p.name + ' için beden seç'"
          @click="mode === 'cart' ? (pick = pick === p.id ? '' : p.id) : ui.preview(p)"
        >
          <PbIcon name="Plus" :size="15" />
        </button>
      </div>
    </article>
  </div>
</template>
<style scoped>
.pick-photo {
  position: relative;
}
.pick-size {
  position: absolute;
  bottom: 4px;
  inset-inline: 5px;
  display: grid;
  background: white;
  box-shadow: 0 2px 10px #0002;
  max-height: 94%;
  overflow: auto;
}
.pick-size button {
  text-align: left;
  padding: 2px 6px;
}
.pick-size button:hover {
  background: #eee;
}
.discount {
  background: #dc281a;
  color: white;
  padding: 5px;
  margin-top: 5px;
}
.product-picks {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 25px 6px;
  margin: 23px 0;
  text-align: center;
  font-size: 12px;
}
.product-picks img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: cover;
  aspect-ratio: 2/3;
  margin: 0 auto 12px;
}
.pick-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  margin-top: 5px;
}
.search {
  grid-template-columns: repeat(6, minmax(0, 1fr));
  column-gap: 12px;
}
@media (max-width: 900px) {
  .search {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
@media (max-width: 600px) {
  .search {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
