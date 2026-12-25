<script setup lang="ts">
useMeta('Mağaza fişi', 'Örnek mağaza fişinin ürün ve toplam bilgilerini bul.')
const started = ref(false)
const items = [
  ['Shirt', 'Ürün bilgileri', 'Ürünün referansını örnek fiş üzerinden kontrol et.'],
  ['CreditCard', 'Ödeme yöntemi', 'Yalnızca test ödemeleri kullanılır. Kart bilgisi girme.'],
  ['CircleDot', 'Alışveriş tutarı', 'Örnek satın almanın toplamını fişte görebilirsin.'],
] as const
const refNo = ref(''),
  show = ref(false),
  tried = ref(false)
function find() {
  tried.value = true
  show.value = refNo.value.trim().toUpperCase() === 'PB10001'
}
</script>
<template>
  <article class="receipt">
    <h1>Mağaza fişi</h1>
    <p class="center">Mağazadaki örnek alışveriş fişini bul.</p>
    <template v-if="!started"
      ><section v-for="[icon, title, detail] in items" :key="icon">
        <PbIcon :name="icon" :size="22" />
        <div>
          <h2>{{ title }}</h2>
          <p>{{ detail }}</p>
        </div>
      </section>
      <PbButton @click="started = true">Fiş ara</PbButton></template
    >
    <form v-else @submit.prevent="find">
      <p>Örnek fiş kodu PB10001. Gerçek fiş bilgisi girme.</p>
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

<style scoped>
.receipt {
  max-width: 680px;
  min-height: 75svh;
  margin: auto;
  padding: 20px 0 60px;
}
.receipt h1,
.receipt h2 {
  font-size: 16px;
}
.receipt h2 {
  margin-bottom: 0;
}
.receipt h1 {
  text-align: center;
}
.receipt p {
  color: #555;
  font-size: 13px;
  margin: 11px 0;
}
.receipt section {
  display: flex;
  gap: 16px;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid var(--line);
}
.receipt section svg {
  flex-shrink: 0;
}
.receipt section p {
  margin-bottom: 0;
}
.receipt form,
.receipt .address {
  margin: 30px 16px;
}
.receipt > .btn {
  margin: 50px 16px 0;
  width: calc(100% - 32px);
}
</style>
