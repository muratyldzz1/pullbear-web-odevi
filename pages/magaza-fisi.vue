<script setup lang="ts">
useMeta('Mağaza fişi', 'Örnek mağaza fişinin ürün ve toplam bilgilerini bul.')
const refNo = ref(''),
  show = ref(false),
  tried = ref(false)
function find() {
  tried.value = true
  show.value = refNo.value.trim().toUpperCase() === 'PB10001'
}
</script>
<template>
  <article class="info narrow">
    <PbLink to="/yardim">Yardım</PbLink><PbTitle>Mağaza fişi</PbTitle>
    <p>Bu örnek mağaza kaydını görüntülemek için PB10001 yaz. Gerçek fiş bilgisi girme.</p>
    <form @submit.prevent="find">
      <FormField
        v-model="refNo"
        label="Örnek fiş numarası"
        :error="tried && !show ? 'Fiş bulunamadı. PB10001 kodunu dene.' : ''"
      /><PbButton>Fişi bul</PbButton>
    </form>
    <div v-if="show" class="address" role="status">
      <b>PB10001 · Örnek fiş</b>
      <p>12.10.2026 · İstanbul</p>
      <PbRule />
      <div class="between">1 × Bomber ceket<PbPrice :price="2590" /></div>
      <PbRule /><strong class="between">Toplam<PbPrice :price="2590" /></strong>
      <p class="muted">Mali değeri yoktur.</p>
      <PbLink to="/iade">İade işlemleri</PbLink>
    </div>
  </article>
</template>
