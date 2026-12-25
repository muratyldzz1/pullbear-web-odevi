<script setup lang="ts">
import type { Order } from '~/types'
const props = defineProps<{ order: Order }>()
const timeline = computed(() => {
  const status = props.order.status
  if (status === 'İptal edildi') return ['Sipariş alındı', 'İptal edildi']
  const stages = ['Sipariş alındı', 'Hazırlanıyor', 'Kargoya verildi', 'Teslim edildi']
  if (status === 'İade talebi alındı') stages.push(status)
  return stages
})
const discount = computed(() =>
  Math.max(
    0,
    Math.round(
      (props.order.items.reduce((amount, row) => amount + row.qty * row.product.price, 0) +
        props.order.fee -
        props.order.total) *
        100,
    ) / 100,
  ),
)
</script>
<template>
  <article>
    <div class="between">
      <b>{{ order.id }}</b><span>{{ order.status }}</span>
    </div>
    <p>{{ order.date }} · {{ order.shipping }}</p>
    <ol class="tracking" aria-label="Sipariş takibi">
      <li
        v-for="(label, i) in timeline"
        :key="label"
        :class="{ done: i <= timeline.indexOf(order.status) }"
        :aria-current="label === order.status ? 'step' : undefined"
      >
        {{ label }}
      </li>
    </ol>
    <BasketLine v-for="row in order.items" :key="lineKey(row)" :line="row" fixed />
    <p v-if="discount" class="between">İndirim<PbPrice :price="-discount" /></p>
    <p class="between">
      Kargo<PbPrice v-if="order.fee" :price="order.fee" /><span v-else>Ücretsiz</span>
    </p>
    <p class="between bold">Toplam<PbPrice :price="order.total" /></p>
    <PbRule />
    <p v-if="order.pickup">
      <b>{{ order.shipping }}</b><br />{{ order.pickup }}<br />{{ order.address.name }}
    </p>
    <p v-else>
      <b>Teslimat adresi</b><br />
      {{ order.address.name }}<br />{{ order.address.line }} · {{ order.address.district }} /
      {{ order.address.city }}
    </p>
  </article>
</template>

<style scoped>
.tracking {
  padding: 8px 0 0 6px;
  margin: 24px 0;
  list-style: none;
}
.tracking li {
  position: relative;
  color: #666;
  border-left: 1px solid #ddd;
  padding: 0 0 17px 22px;
}
.tracking li:last-child {
  border-color: transparent;
  padding-bottom: 0;
}
.tracking li:before {
  content: '';
  position: absolute;
  left: -6px;
  top: 3px;
  width: 9px;
  height: 9px;
  border-radius: 100%;
  border: 1px solid #999;
  background: white;
}
.tracking li.done {
  color: #111;
}
.tracking li.done:before {
  background: #111;
  border-color: #111;
}
.tracking li[aria-current] {
  font-weight: bold;
}
</style>
