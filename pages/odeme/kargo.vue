<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart'] })
useMeta('Kargo')
const cart = useCartStore()
</script>
<template>
  <section>
    <PbTitle>Kargo</PbTitle
    ><button
      v-for="[method, detail] in [
        ['Mağazadan teslim', '3–5 iş günü · Ücretsiz'],
        ['Standart teslimat', '3–5 iş günü · Ücretsiz'],
        ['Hızlı teslimat', '1–2 iş günü · 99 TL'],
      ]"
      :key="method"
      class="address between wide"
      :class="{ selected: cart.shipping === method }"
      :aria-pressed="cart.shipping === method"
      @click="cart.shipping = method"
    >
      <b>{{ method }}</b>{{ detail }}</button
    ><PbButton :disabled="!cart.shipping" @click="navigateTo('/odeme/odeme')">Ödemeye devam et</PbButton>
  </section>
</template>
