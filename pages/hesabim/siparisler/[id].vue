<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
const auth = useAuthStore()
useMeta('Sipariş detayları')
const id = String(useRoute().params.id),
  order = auth.orders.find((o) => o.id === id)
const confirm = ref<HTMLDialogElement>()
const refund = computed(() => order?.status === 'Teslim edildi')
function update() {
  if (order) order.status = refund.value ? 'İade talebi alındı' : 'İptal edildi'
  confirm.value?.close()
}
</script>
<template>
  <section>
    <NuxtLink class="row back-orders" to="/hesabim/siparisler"
      ><PbIcon name="ArrowLeft" />Siparişlerim</NuxtLink
    ><PbTitle>Sipariş detayları</PbTitle
    ><template v-if="order"
      ><OrderView :order="order" /><template
        v-if="['Teslim edildi', 'Hazırlanıyor'].includes(order.status)"
      >
        <PbButton outline @click="confirm?.showModal()">{{
          refund ? 'İade talebi oluştur' : 'Örnek siparişi iptal et'
        }}</PbButton>
        <dialog class="order-modal" ref="confirm" aria-labelledby="question">
          <h2 id="question">
            {{ refund ? 'İade talebi oluşturulsun mu?' : 'Sipariş iptal edilsin mi?' }}
          </h2>
          <p>{{ order.id }} · Bu işlem örnek siparişin tamamına uygulanır.</p>
          <PbButton @click="update">{{ refund ? 'İadeyi onayla' : 'İptali onayla' }}</PbButton>
          <PbButton outline @click="confirm?.close()">Vazgeç</PbButton>
        </dialog></template
      ></template
    >
    <p v-else>Sipariş bulunamadı.</p>
    <PbLink to="/hesabim/siparisler">Tüm siparişler</PbLink>
  </section>
</template>

<style scoped>
.order-modal {
  border: 0;
  width: min(400px, 92vw);
  margin: auto;
  padding: 30px;
}
.order-modal::backdrop {
  background: #0005;
}
.order-modal button {
  margin-top: 10px;
}
</style>
