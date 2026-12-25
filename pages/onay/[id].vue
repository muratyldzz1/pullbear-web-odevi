<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useMeta('Sipariş onayı')
const id = String(useRoute().params.id),
  auth = useAuthStore(),
  order = auth.user ? auth.orders.find((o) => o.id === id) : useCartStore().guestOrder
</script>
<template>
  <section class="narrow">
    <template v-if="order"
      ><div class="center"><PbIcon name="Check" :size="36" /><PbTitle>Siparişin alındı</PbTitle></div>
      <p class="hint">Demo tamamlandı. Ödeme alınmadı ve kargo gönderilmeyecek.</p>
      <OrderView :order="order" />
      <p v-if="!auth.user">Misafir siparişi yalnızca bu sayfa yenilenene kadar görünür.</p>
      <NuxtLink v-else :to="'/hesabim/siparisler/' + id" class="btn"
        >Sipariş detayları</NuxtLink
      ></template
    >
    <p v-else>Sipariş bulunamadı.</p>
    <PbLink to="/">Ana sayfaya dön</PbLink>
  </section>
</template>
