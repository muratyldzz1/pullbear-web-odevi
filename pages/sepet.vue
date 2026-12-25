<script setup lang="ts">
useMeta('Sepet')
const cart = useCartStore()
</script>
<template>
  <div class="wrap checkout">
    <section>
      <PbTitle>Sepet ({{ cart.money.count }})</PbTitle><BasketPanel page /><PbLink to="/kategori/yeni"
        >Alışverişe devam et</PbLink
      >
    </section>
    <CheckoutSummary v-if="cart.items.length" basket />
  </div>
</template>
