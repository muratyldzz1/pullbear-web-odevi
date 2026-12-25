<script setup lang="ts">
const cart = useCartStore()
const { finish, error, busy } = useCheckout()
const method = ref(''),
  code = ref(''),
  checked = ref(false),
  tried = ref(false)
async function pay() {
  tried.value = true
  if (method.value && code.value === '123456' && checked.value) await finish()
}
</script>
<template>
  <form @submit.prevent="pay" novalidate>
    <p class="hint">Bu bir ödeme simülasyonudur. Gerçek kart bilgisi girme.</p>
    <div class="options">
      <PbChoice
        v-for="m in ['Test kartı •••• 4242', 'Test cüzdanı']"
        :key="m"
        :selected="method === m"
        @click="method = m"
        >{{ m }}</PbChoice
      >
    </div>
    <PbError v-if="tried && !method" message="Ödeme yöntemi seç." />
    <FormField
      v-model="code"
      label="Demo onay kodu (123456)"
      autocomplete="off"
      :error="tried && code !== '123456' ? 'Örnek kodu kontrol et.' : ''"
    /><FormAgree v-model="checked">Örnek siparişi ve koşulları onaylıyorum.</FormAgree
    ><PbError v-if="tried && !checked" message="Devam etmek için onay ver." /><PbError
      :message="error"
    />
    <p class="between">
      <PbLink to="/kosullar" target="_blank">Kullanım koşulları</PbLink
      ><b>Toplam <PbPrice :price="cart.total" /></b>
    </p>
    <PbButton :disabled="busy">{{ busy ? 'Kaydediliyor…' : 'Siparişi tamamla' }}</PbButton>
  </form>
</template>
