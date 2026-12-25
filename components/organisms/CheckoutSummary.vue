<script setup lang="ts">
const cart = useCartStore()
defineProps<{ basket?: boolean }>()
</script>
<template>
  <aside class="summary">
    <h2>Alışveriş özeti</h2>
    <div class="order-list" v-if="!basket">
      <BasketLine v-for="row in cart.items" :key="lineKey(row)" :line="row" fixed />
    </div>
    <p v-if="basket || cart.money.discount || cart.fee" class="between">
      Ara toplam<PbPrice :price="cart.money.sum" />
    </p>
    <p v-if="cart.money.discount" class="between">
      Sepet indirimi<PbPrice :price="-cart.money.discount" />
    </p>
    <p v-if="!basket && cart.shipping" class="between">
      Gönderi<span v-if="!cart.shipping">Henüz seçilmedi</span
      ><PbPrice v-else-if="cart.fee" :price="cart.fee" /><span v-else>Ücretsiz</span>
    </p>
    <p v-if="!basket && cart.collecting && cart.pickup">
      <b>{{ cart.shipping }}</b
      ><br />{{ cart.pickup }}
    </p>
    <PbRule />
    <p class="between bold">Toplam<PbPrice :price="basket ? cart.money.net : cart.total" /></p>
    <NuxtLink v-if="basket" to="/odeme/adres" class="btn">Satın al</NuxtLink>
    <p class="muted">KDV dahil · Demo sipariş</p>
  </aside>
</template>
