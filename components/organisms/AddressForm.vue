<script setup lang="ts">
const auth = useAuthStore(),
  ui = useUiStore(),
  cart = useCartStore()
const form = reactive(
  ui.editing
    ? { ...ui.editing }
    : {
        id: crypto.randomUUID(),
        name: auth.user?.name || '',
        title: '',
        city: '',
        line: '',
        district: '',
        phone: '',
      },
)
const attempted = ref(false)
const fields = {
  title: 'Adres başlığı',
  name: 'Ad ve soyad',
  phone: 'Cep telefonu',
  city: 'İl',
  district: 'İlçe',
  line: 'Açık adres',
}
function error(k: keyof typeof fields) {
  if (k === 'phone' && !phoneOK(form.phone)) return '05 ile başlayan 11 haneli numara gir.'
  if (k === 'name' && !fullName(form.name)) return 'Ad ve soyad gir.'
  if (k === 'line' && form.line.trim().length < 10)
    return 'Sokak ve kapı numarası dahil en az 10 karakter gir.'
  return form[k].trim().length < 2 ? 'Bu alanı doldur.' : ''
}
function save() {
  attempted.value = true
  if ((Object.keys(fields) as (keyof typeof fields)[]).some((k) => error(k))) return
  auth.addresses = [{ ...form }, ...auth.addresses.filter((a) => a.id !== form.id)]
  cart.addressId = form.id
  ui.open('')
  ui.toast('Adres kaydedildi')
}
</script>
<template>
  <form @submit.prevent="save">
    <p class="muted">Yalnızca örnek adres bilgileri gir.</p>
    <FormField
      v-for="(label, k) in fields"
      :key="k"
      :label="label"
      v-model="form[k]"
      :type="k === 'phone' ? 'tel' : 'text'"
      :error="attempted ? error(k) : ''"
    /><PbButton>Adresi kaydet</PbButton>
  </form>
</template>
