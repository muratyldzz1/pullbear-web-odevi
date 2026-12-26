<script setup lang="ts">
const ui = useUiStore(),
  ask = ref(false)
function answered() {
  try {
    return Boolean(localStorage.getItem('pb-country') || sessionStorage.getItem('pb-market'))
  } catch {
    return false
  }
}
onMounted(() => {
  ask.value = !answered()
})
watch(
  () => ui.panel,
  () => {
    if (answered()) ask.value = false
  },
)
function respond(remember: boolean) {
  ask.value = false
  try {
    if (remember) localStorage.setItem('pb-country', 'TR')
    sessionStorage.setItem('pb-market', 'seen')
  } catch {
    if (remember) ui.toast('Tarayıcı konum tercihini kaydedemedi.')
  }
}
</script>
<template>
  <aside v-if="ask && !ui.panel" class="country-hint" aria-label="Yerel pazar tercihi">
    <div class="between">
      Bulunduğun yerel pazar: Türkiye <button class="under muted" @click="ui.open('country')">Konumu değiştir</button>
    </div>
    <p class="muted">Konumunu kaydetmek ister misin?</p>
    <div class="row">
      <PbButton outline @click="respond(false)">Hayır</PbButton
      ><PbButton @click="respond(true)">Evet</PbButton>
    </div>
  </aside>
</template>
