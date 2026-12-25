<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
const auth = useAuthStore()
useMeta('Sipariş detayları')
const id = String(useRoute().params.id),
  order = auth.orders.find((o) => o.id === id)
</script>
<template>
  <section>
    <PbTitle>Sipariş detayları</PbTitle
    ><template v-if="order"
      ><OrderView :order="order" /><PbButton
        v-if="order.status === 'Teslim edildi'"
        outline
        @click="order.status = 'İade talebi alındı'"
        >İade talebi oluştur</PbButton
      ><PbButton v-if="order.status === 'Hazırlanıyor'" outline @click="order.status = 'İptal edildi'"
        >Örnek siparişi iptal et</PbButton
      ></template
    >
    <p v-else>Sipariş bulunamadı.</p>
    <PbLink to="/hesabim/siparisler">Tüm siparişler</PbLink>
  </section>
</template>
