<script setup lang="ts">
const ui = useUiStore(),
  ask = ref(false)
onMounted(() => {
  ask.value = !localStorage.getItem('pb-country') && !sessionStorage.getItem('pb-market')
})
watch(
  () => ui.panel,
  () => {
    if (localStorage.getItem('pb-country') || sessionStorage.getItem('pb-market')) ask.value = false
  },
)
function respond(remember: boolean) {
  if (remember) localStorage.setItem('pb-country', 'TR')
  sessionStorage.setItem('pb-market', 'seen')
  ask.value = false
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
