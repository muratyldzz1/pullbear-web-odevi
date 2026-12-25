<script setup lang="ts">
defineProps<{ simple?: boolean }>()
const route = useRoute(),
  ui = useUiStore(),
  cart = useCartStore(),
  auth = useAuthStore(),
  reference = useReference()
const mounted = ref(false)
onMounted(() => {
  mounted.value = true
})
const landing = computed(() => route.path === '/' || route.path === '/yardim')
const white = computed(() => landing.value && ui.panel !== 'menu')
const promo = computed(() => !landing.value && !['/kadin', '/erkek'].includes(route.path) && ui.promo)
function profile() {
  if (auth.user) navigateTo('/hesabim')
  else navigateTo('/giris')
}
</script>
<template>
  <header :class="{ landing, white, menuopen: ui.panel === 'menu' }">
    <div v-if="promo && !simple" class="announcement">
      <NuxtLink to="/kampanya/karistir"
        >SEPET İNDİRİMİ · İki parçada %5, üç ve daha fazla parçada %10 kazan.
        <u>Ürünleri incele</u></NuxtLink
      ><button aria-label="Duyuruyu kapat" @click="ui.promo = false">
        <PbIcon name="X" :size="13" />
      </button>
    </div>
    <div class="topbar">
      <button
        v-if="!simple"
        class="hamburger"
        :aria-expanded="ui.panel === 'menu'"
        aria-label="Menü"
        @click="ui.open(ui.panel === 'menu' ? '' : 'menu')"
      >
        <span /><span /></button
      ><NuxtLink v-else to="/sepet" class="simple-back">Sepet</NuxtLink>
      <NuxtLink class="logo" to="/" aria-label="PULL&BEAR ana sayfa" @click="ui.open('')"
        ><PbMark
          :photo="
            reference ? '/yerel/logo_pull_' + (white ? 'white' : 'black') + '_new.svg' : undefined
          "
      /></NuxtLink>
      <nav v-if="!simple" class="actions">
        <button class="find" @click="ui.open('search')">
          <PbIcon name="Search" :size="22" /><span>Ara</span></button
        ><button
          class="icon"
          :aria-label="mounted && auth.user ? 'Hesabım' : 'Hesabına gir'"
          @click="profile"
        >
          <PbHeaderIcon /></button
        ><button class="icon bag" aria-label="Sepeti görüntüle" @click="ui.open('cart')">
          <PbHeaderIcon bag /><span v-if="mounted && cart.money.count">{{ cart.money.count }}</span>
        </button>
      </nav>
    </div>
  </header>
</template>
