<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart'] })
useMeta('Kargo')
const cart = useCartStore(),
  { address } = useCheckout()
const methods = computed(() =>
  cart.collecting
    ? [{ method: cart.shipping, detail: '3–5 iş günü · Ücretsiz' }]
    : [
        { method: 'Standart teslimat', detail: '3–5 iş günü · Ücretsiz' },
        { method: 'Hızlı teslimat', detail: '1–2 iş günü · 99 TL' },
      ],
)
</script>
<template>
  <section>
    <PbTitle>Teslimat yöntemleri</PbTitle>
    <div class="between">
      <b>{{ cart.collecting ? cart.shipping : 'Adrese teslim' }}</b
      ><PbLink to="/odeme/adres">Değiştir</PbLink>
    </div>
    <p>
      {{ address?.name }} ·
      {{ cart.pickup || [address?.line, address?.district, address?.city].join(' / ') }}
    </p>
    <button
      v-for="{ method, detail } in methods"
      :key="method"
      class="address between wide"
      :class="{ selected: cart.shipping === method }"
      :aria-pressed="cart.shipping === method"
      @click="cart.choose(method)"
    >
      <b>{{ method }}</b
      >{{ detail }}<PbIcon v-if="cart.shipping === method" name="Check" />
    </button>
    <PbButton :disabled="!cart.readyToShip" @click="navigateTo('/odeme/odeme')"
      >Ödemeye devam et</PbButton
    >
  </section>
</template>
