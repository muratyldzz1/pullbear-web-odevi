<script setup lang="ts">
import type { Product } from '~/types'
defineProps<{ items: Product[]; compact?: boolean }>()
const cart = useCartStore()
const ui = useUiStore(),
  fav = useFavoritesStore()
</script>
<template>
  <div :class="['grid', { compact }]">
    <ItemCard
      v-for="(p, i) in items"
      :key="p.id"
      :item="p"
      :eager="i < 4"
      :active="fav.has(p)"
      @toggle="fav.toggle(p)"
      @preview="ui.preview(p)"
      @add="cart.add(p, $event)"
    />
  </div>
</template>
