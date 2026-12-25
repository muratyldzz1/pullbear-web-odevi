<script setup lang="ts">
defineProps<{ checkout?: boolean }>()
const auth = useAuthStore(),
  cart = useCartStore(),
  ui = useUiStore()
</script>
<template>
  <div>
    <p v-if="!auth.addresses.length">Kayıtlı adresin bulunmuyor.</p>
    <AddressCard
      v-for="a in auth.addresses"
      :key="a.id"
      :address="a"
      :selected="checkout && a.id === cart.addressId"
      :checkout="checkout"
      @choose="cart.addressId = a.id"
      @edit="ui.address(a)"
      @remove="auth.addresses = auth.addresses.filter((x) => x.id !== a.id)"
    /><PbButton outline @click="ui.address()">Yeni adres ekle</PbButton>
  </div>
</template>
