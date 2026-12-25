<script setup lang="ts">
useMeta('İstek listem')
const fav = useFavoritesStore()
</script>
<template>
  <div class="listing">
    <PbTitle>İstek listem ({{ fav.items.length }})</PbTitle
    ><ContentState :empty="!fav.items.length" message="Henüz favori ürünün yok."
      ><ProductGrid :items="fav.items"
    /></ContentState>
  </div>
</template>
