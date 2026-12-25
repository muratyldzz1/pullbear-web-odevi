<script setup lang="ts">
import type { Branch } from '~/types'
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart'] })
useMeta('Kargo')
const cart = useCartStore()
const {
  data: stores,
  status,
  refresh,
} = useFetch<Branch[]>('/stores', { baseURL: useRuntimeConfig().public.apiBase, server: false })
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
    ><ContentState
      v-if="cart.collecting"
      :busy="status === 'pending'"
      :failed="status === 'error'"
      :empty="!stores?.length"
      @retry="refresh()"
    >
      <label
        >Örnek teslim mağazasını seç
        <select class="address wide" v-model="cart.pickup">
          <option disabled value="">Mağaza seç</option>
          <option
            v-for="b in stores"
            :key="b.city + b.name"
            :value="[b.city, b.area, b.name].join(' · ')"
          >
            {{ b.city }} · {{ b.area }} · {{ b.name }}
          </option>
        </select></label
      ></ContentState
    >
    <PbButton :disabled="!cart.readyToShip" @click="navigateTo('/odeme/odeme')"
      >Ödemeye devam et</PbButton
    >
  </section>
</template>
