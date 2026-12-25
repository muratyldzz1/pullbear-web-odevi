<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
const auth = useAuthStore()
useMeta('Profilim')
const name = ref(auth.user?.name || ''),
  fail = ref(false),
  ui = useUiStore()
function save() {
  fail.value = !fullName(name.value)
  if (!fail.value && auth.user) {
    auth.user.name = name.value.trim()
    ui.toast('Profil güncellendi')
  }
}
</script>
<template>
  <section>
    <PbTitle>Profilim</PbTitle>
    <div class="profile-shortcuts">
      <NuxtLink
        v-for="[to, label, count] in [
          ['siparisler', 'Siparişlerim', auth.orders.length],
          ['adresler', 'Adreslerim', auth.addresses.length],
          ['yorumlar', 'Yorumlarım', auth.reviews.length],
        ]"
        :key="to"
        :to="'/hesabim/' + to"
        class="between"
        ><b>{{ label }} ({{ count }})</b><PbIcon name="ChevronRight"
      /></NuxtLink>
    </div>
    <h2>Kişisel bilgiler</h2>
    <p>{{ auth.user?.email }}</p>
    <form class="short" @submit.prevent="save">
      <FormField
        v-model="name"
        label="Ad ve soyad"
        :error="fail ? 'Adını ve soyadını gir.' : ''"
      /><PbButton>Değişiklikleri kaydet</PbButton>
    </form>
  </section>
</template>
