<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart'] })
useMeta('Ödeme')
const cart = useCartStore(),
  { address } = useCheckout()
</script>
<template>
  <section>
    <PbTitle>Ödeme</PbTitle>
    <div class="between"><b>Teslimat</b><PbLink to="/odeme/adres">Değiştir</PbLink></div>
    <p>
      {{ address?.name }} ·
      {{ cart.pickup || [address?.line, address?.district, address?.city].join(' / ') }}
    </p>
    <div class="between">
      <b>{{ cart.shipping }}</b
      ><PbLink to="/odeme/kargo">Kargo seçimini değiştir</PbLink>
    </div>
    <PbRule />
    <h2>Ödeme yöntemi</h2>
    <PaymentForm />
  </section>
</template>
