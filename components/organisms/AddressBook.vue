<script setup lang="ts">
defineProps<{ checkout?: boolean }>()
const auth = useAuthStore(),
  cart = useCartStore(),
  ui = useUiStore()
const removeId = ref(''),
  dialog = ref<HTMLDialogElement>()
function requestRemoval(id: string) {
  removeId.value = id
  dialog.value?.showModal()
}
function remove() {
  auth.addresses = auth.addresses.filter((a) => a.id !== removeId.value)
  if (cart.addressId === removeId.value) cart.addressId = auth.addresses[0]?.id || ''
  dialog.value?.close()
  ui.toast('Adres silindi')
}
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
      @remove="requestRemoval(a.id)"
    /><PbButton outline @click="ui.address()">Yeni adres ekle</PbButton>
    <dialog ref="dialog" class="account-confirm" aria-label="Adresi sil">
      <h2>Adres silinsin mi?</h2>
      <p>{{ auth.addresses.find((a) => a.id === removeId)?.title }} · Önceki siparişler değişmez.</p>
      <PbButton outline @click="dialog?.close()">Vazgeç</PbButton
      ><PbButton @click="remove">Adresi sil</PbButton>
    </dialog>
  </div>
</template>
