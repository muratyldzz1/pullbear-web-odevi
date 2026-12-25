<script setup lang="ts">
import type { Order } from '~/types'
defineProps<{ order: Order }>()
</script>
<template>
  <article>
    <div class="between">
      <b>{{ order.id }}</b><span>{{ order.status }}</span>
    </div>
    <p>{{ order.date }} · {{ order.shipping }}</p>
    <BasketLine v-for="row in order.items" :key="lineKey(row)" :line="row" fixed />
    <p class="between bold">Toplam<PbPrice :price="order.total" /></p>
    <PbRule />
    <p v-if="order.pickup">
      <b>Teslim mağazası</b><br />{{ order.pickup }}<br />{{ order.address.name }}
    </p>
    <p v-else>
      <b>Teslimat adresi</b><br />
      {{ order.address.name }}<br />{{ order.address.line }} · {{ order.address.district }} /
      {{ order.address.city }}
    </p>
  </article>
</template>
