<script setup lang="ts">
import type { Product } from '~/types'
defineProps<{ items: Product[]; mode: 'search' | 'cart' | 'favorites'; saved?: string[] }>()
defineEmits<{ save: [item: Product] }>()
const ui = useUiStore(),
  fav = useFavoritesStore()
</script>
<template>
  <div :class="['product-picks', mode]">
    <article v-for="p in items" :key="p.id">
      <NuxtLink :to="'/urun/' + p.id" @click="ui.open('')"
        ><PbImage :src="p.images[0]" :alt="p.name" loading="lazy" /><PbPrice :price="p.price"
      /></NuxtLink>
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
          @click="ui.preview(p)"
        >
          <PbIcon name="Plus" :size="15" />
        </button>
      </div>
    </article>
  </div>
</template>
<style scoped>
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
