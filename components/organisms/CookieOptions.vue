<script setup lang="ts">
const ui = useUiStore()
const settings = reactive({ analytics: false, personal: false, ads: false })
onMounted(() => {
  try {
    Object.assign(settings, JSON.parse(localStorage.getItem('pb-consent') || '{}'))
  } catch {}
})
function save(all?: boolean) {
  if (all !== undefined) settings.ads = settings.analytics = settings.personal = all
  localStorage.setItem('pb-consent', JSON.stringify(settings))
  localStorage.setItem('analytics', settings.analytics ? 'yes' : 'no')
  ui.open('')
  ui.toast('Çerez tercihlerin kaydedildi')
}
</script>
<template>
  <section>
    <p>Bu sınıf uygulamasında seçimlerin yalnızca cihazında tutulur. Harici izleme yapılmaz.</p>
    <PbLink to="/cerez-politikasi">Çerez politikası</PbLink><PbRule />
    <div class="between"><b>Gerekli çerezler</b><small>Her zaman açık</small></div>
    <FormAgree v-model="settings.analytics">Analiz</FormAgree
    ><FormAgree v-model="settings.personal">Kişiselleştirme</FormAgree
    ><FormAgree v-model="settings.ads">Reklam tercihleri</FormAgree>
    <PbButton @click="save(true)">Tümünü kabul et</PbButton
    ><PbButton outline @click="save(false)">İsteğe bağlı olanları reddet</PbButton
    ><PbButton outline @click="save()">Seçimlerimi kaydet</PbButton>
  </section>
</template>
