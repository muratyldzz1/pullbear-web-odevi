<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
const auth = useAuthStore()
useMeta('Siparişlerim')
</script>
<template>
  <section>
    <PbTitle>Siparişlerim</PbTitle
    ><ContentState :empty="!auth.orders.length" message="Henüz siparişin yok."
      ><NuxtLink
        v-for="o in auth.orders"
        :key="o.id"
        :to="'/hesabim/siparisler/' + o.id"
        class="order-link"
        ><PbImage :src="o.items[0].product.images[0]" :alt="o.items[0].product.name" /><span
          >{{ o.id }} · {{ o.date }}<br />{{ o.status }}</span
        ><PbPrice :price="o.total" /><PbIcon name="ChevronRight" /></NuxtLink
    ></ContentState>
  </section>
</template>
