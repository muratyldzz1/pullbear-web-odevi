<script setup lang="ts">
defineProps<{ page?: boolean; editing?: boolean }>()
const fav = useFavoritesStore()
function move(row: import('~/types').CartItem) {
  if (!fav.has(row.product)) fav.toggle(row.product)
  cart.change(row, 0)
}
const cart = useCartStore(),
  ui = useUiStore()
</script>
<template>
  <div>
    <ContentState :empty="!cart.items.length" message="Sepetin boş."
      ><BasketLine
        v-for="row in cart.items"
        :key="lineKey(row)"
        :line="row"
        @change="cart.change(row, $event)"
        :editing="editing"
        @move="move(row)"
      />
      <div v-if="!page" class="mini-bottom">
        <div class="between">
          <b>Toplam ({{ cart.money.count }})</b><PbPrice :price="cart.money.net" />
        </div>
        <NuxtLink to="/sepet" @click="ui.open('')" class="btn">Sepeti görüntüle</NuxtLink
        ><NuxtLink to="/odeme/adres" class="btn outline">Satın al</NuxtLink>
      </div></ContentState
    >
  </div>
</template>
