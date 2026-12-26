<script setup lang="ts">
const props = defineProps<{ simple?: boolean; searchPanel?: boolean }>()
const route = useRoute(),
  ui = useUiStore(),
  cart = useCartStore(),
  auth = useAuthStore()
const mounted = ref(false)
onMounted(() => {
  mounted.value = true
})
const searching = computed(
  () => props.searchPanel || (route.path === '/arama' && ui.panel !== 'menu'),
)
const selected = computed(() => (ui.panel === 'search' ? ui.gender : route.query.gender))
function choose(g: 'kadin' | 'erkek') {
  ui.gender = g
  if (ui.panel !== 'search') navigateTo({ path: '/arama', query: { q: route.query.q, gender: g } })
}
function exitSearch() {
  if (ui.panel === 'search') ui.open('')
  else navigateTo('/' + ui.gender)
}
const collection = computed(() => ['/kadin', '/erkek'].includes(route.path))
const landing = computed(() => route.path === '/' || route.path === '/yardim')
const feature = computed(() =>
  ['/hakkimizda', '/hizmetler', '/uygulama', '/iletisim'].includes(route.path),
)
const receipt = computed(() => !searching.value && route.path === '/magaza-fisi' && ui.panel !== 'menu')
const white = computed(() => landing.value && ui.panel !== 'menu')
const promo = computed(
  () =>
    (searching.value ||
      (!landing.value &&
        !['/teslimat', '/iade', '/iletisim', '/magazalar'].includes(route.path) &&
        !feature.value &&
        !receipt.value &&
        !collection.value)) &&
    ui.promo,
)
function profile() {
  if (auth.user) navigateTo('/hesabim')
  else navigateTo('/giris')
}
</script>
<template>
  <header
    :class="{
      searching,
      landing: !searching && (landing || feature),
      white: !searching && white,
      'collection-header': !searching && collection,
      menuopen: ui.panel === 'menu',
    }"
  >
    <div v-if="promo && !simple" class="announcement">
      <NuxtLink to="/kampanya/karistir"
        >KARIŞTIR VE EŞLEŞTİR · 2 üründe %5, 3 ve üzeri üründe %10 indirim | <u>Seçkiyi keşfet</u></NuxtLink
      ><button aria-label="Duyuruyu kapat" @click="ui.promo = false">
        <PbIcon name="X" :size="13" />
      </button>
    </div>
    <div class="topbar">
      <NuxtLink v-if="receipt" to="/yardim" aria-label="Yardıma dön"
        ><PbIcon name="ArrowLeft" :size="22" /></NuxtLink
      ><button
        v-else-if="!simple"
        class="hamburger"
        :aria-expanded="ui.panel === 'menu'"
        :aria-label="ui.panel === 'menu' ? 'Menüyü kapat' : 'Menü'"
        @click="ui.open(ui.panel === 'menu' ? '' : 'menu')"
      >
        <span /><span /></button
      ><NuxtLink v-else to="/sepet" class="simple-back">Sepet</NuxtLink>
      <nav v-if="searching" class="search-gender" aria-label="Arama bölümü">
        <button
          v-for="g in ['kadin', 'erkek'] as const"
          :key="g"
          :aria-pressed="g === selected"
          @click="choose(g)"
        >
          {{ g === 'kadin' ? 'KADIN' : 'ERKEK' }}
        </button>
      </nav>
      <NuxtLink
        class="logo"
        :to="collection ? '/?secim=1' : '/'"
        :aria-label="collection ? 'PULL&BEAR koleksiyon seçimi' : 'PULL&BEAR ana sayfa'"
        @click="ui.open('')"
        ><strong v-if="!searching && route.path === '/marka/stwd'" class="stwd-title">STWD</strong
        ><PbMark v-else /></NuxtLink>
      <nav v-if="!simple" class="actions">
        <button v-if="!receipt && !searching" class="find" aria-label="Ara" @click="ui.open('search')">
          <PbIcon name="Search" :size="22" /><span>Ara</span></button
        ><button
          class="icon"
          :aria-label="mounted && auth.user ? 'Hesabım' : 'Hesabına gir'"
          @click="profile"
        >
          <PbHeaderIcon /></button
        ><button v-if="!receipt" class="icon bag" aria-label="Sepeti görüntüle" @click="ui.open('cart')">
          <PbHeaderIcon bag /><span v-if="mounted && cart.money.count">{{ cart.money.count }}</span>
        </button>
        <button v-if="searching" aria-label="Aramayı kapat" class="exit-search" @click="exitSearch">
          <PbIcon name="X" :size="20" />
        </button>
      </nav>
    </div>
  </header>
</template>
