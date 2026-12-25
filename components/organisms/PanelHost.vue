<script setup lang="ts">
import type { Panel } from '~/types'
const reference = useReference()
const ui = useUiStore(),
  modal = ref<HTMLDialogElement>()
const titles: Record<Panel, string> = {
  '': '',
  menu: 'Menü',
  cart: 'Sepet',
  filter: 'Filtrele',
  login: 'Hesabına gir',
  quick: 'Hızlı önizleme',
  address: 'Adres bilgileri',
  search: 'Ara',
  preferences: 'Çerez tercihleri',
  access: 'Erişilebilirlik',
  country: 'Konum',
  sizes: 'Ölçüler',
  shipping: 'Kargolar ve iadeler',
  stores: 'Mağaza stokları',
}
const close = () => ui.open('')
watch(
  () => ui.panel,
  async (p) => {
    await nextTick()
    if (!p) {
      modal.value?.close()
      return
    }
    if (!modal.value?.open) modal.value?.showModal()
    if (modal.value) {
      modal.value.scrollTop = 0
      if (p !== 'filter' && p !== 'country')
        modal.value.querySelector('input')?.focus({ preventScroll: true })
    }
  },
  { immediate: true },
)
const remember = ref(false)
function saveCountry() {
  sessionStorage.setItem('pb-market', 'seen')
  if (remember.value) localStorage.setItem('pb-country', 'TR')
  close()
  ui.toast('Türkiye · Türkçe')
}
</script>
<template>
  <dialog
    ref="modal"
    :aria-label="titles[ui.panel]"
    :class="['drawer', ui.panel === 'address' ? 'address-form' : ui.panel]"
    @cancel.prevent="close"
    @click.self="close"
  >
    <div v-if="ui.panel" :key="ui.panel" class="panel-shell">
      <template v-if="ui.panel === 'menu'"><StoreHeader /><MegaMenu /></template
      ><CookieOptions v-else-if="ui.panel === 'preferences'" /><BagTabs
        v-else-if="ui.panel === 'cart'"
      /><SearchPanel v-else-if="ui.panel === 'search'" /><template v-else>
        <PanelTitle :title="titles[ui.panel]" @close="close" />
        <div class="panel-body">
          <AuthForm v-if="ui.panel === 'login'" mode="login" modal /><AddressForm
            v-else-if="ui.panel === 'address'"
          /><FilterPanel v-else-if="ui.panel === 'filter'" />
          <template v-else-if="ui.panel === 'quick' && ui.quick"
            ><ProductGallery :item="ui.quick" :key="ui.quick.id" quick /><ProductBuy
              :item="ui.quick"
              quick
            /><PbLink :to="'/urun/' + ui.quick.id" @click="close">Ürünün tamamını gör</PbLink></template
          >
          <template v-else-if="ui.panel === 'access'"
            ><FormAgree v-model="ui.large">Büyük yazı</FormAgree
            ><FormAgree v-model="ui.contrast">Yüksek kontrast</FormAgree></template
          >

          <section v-else-if="ui.panel === 'country'" class="market-form">
            <PbMark :photo="reference ? '/yerel/logo_pull_black_new.svg' : undefined" />
            <h2>Konum ve dil</h2>
            <select aria-label="Ülke">
              <option>Türkiye</option>
            </select>
            <select aria-label="Dil">
              <option>Türkçe</option>
            </select>
            <FormAgree v-model="remember">Seçimimi hatırla</FormAgree>
            <PbButton @click="saveCountry">Devam et</PbButton>
            <p class="muted">
              Bu ders sürümünde yalnız Türkiye kataloğu bulunuyor. Diğer ülkeler resmî siteyi açar.
            </p>
            <nav>
              <a
                v-for="[code, label] in [
                  ['es', 'İspanya'],
                  ['gb', 'İngiltere'],
                  ['fr', 'Fransa'],
                  ['de', 'Almanya'],
                  ['it', 'İtalya'],
                  ['nl', 'Hollanda'],
                  ['gr', 'Yunanistan'],
                  ['us', 'ABD'],
                  ['pl', 'Polonya'],
                  ['mx', 'Meksika'],
                  ['pt', 'Portekiz'],
                ]"
                :key="code"
                :href="'https://www.pullandbear.com/' + code + '/'"
                rel="noopener noreferrer"
                target="_blank"
                >{{ label }}</a><button class="under" @click="saveCountry">Türkiye</button>
            </nav>
            <button class="under" style="margin-top: 28px" @click="ui.open('preferences')">
              Çerez tercihleri
            </button>
          </section>
          <ItemPanel
            v-else-if="(ui.panel === 'sizes' || ui.panel === 'shipping') && ui.stock"
            :item="ui.stock.item"
            :selected="ui.stock.selected"
            :shipping="ui.panel === 'shipping'"
          />
          <StockPanel
            v-else-if="ui.panel === 'stores' && ui.stock"
            :item="ui.stock.item"
            :selected="ui.stock.selected"
          /></div
      ></template>
    </div>
  </dialog>
</template>
