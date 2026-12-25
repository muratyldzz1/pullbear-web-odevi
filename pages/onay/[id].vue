<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useMeta('Sipariş onayı')
const id = String(useRoute().params.id),
  order = useAuthStore().orders.find((o) => o.id === id)
</script>
<template>
  <section class="narrow">
    <template v-if="order"
      ><PbTitle>Siparişin alındı</PbTitle>
      <p class="hint">Demo tamamlandı. Ödeme alınmadı ve kargo gönderilmeyecek.</p>
      <OrderView :order="order" /><NuxtLink :to="'/hesabim/siparisler/' + id" class="btn"
        >Sipariş detayları</NuxtLink
      ></template
    >
    <p v-else>Sipariş bulunamadı.</p>
    <PbLink to="/">Ana sayfaya dön</PbLink>
  </section>
</template>
