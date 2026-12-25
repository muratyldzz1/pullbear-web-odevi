<script setup lang="ts">
import type { Panel } from '~/types'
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
      if (p !== 'filter') modal.value.querySelector('input')?.focus({ preventScroll: true })
    }
  },
  { immediate: true },
)
function saveCountry() {
  localStorage.setItem('pb-country', 'TR')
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
      ><BagTabs v-else-if="ui.panel === 'cart'" /><SearchPanel
        v-else-if="ui.panel === 'search'"
      /><template v-else>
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
          <CookieOptions v-else-if="ui.panel === 'preferences'" />
          <section v-else-if="ui.panel === 'country'">
            <h2>Ülke ve dil</h2>
            <p>Türkiye · Türkçe · TL</p>
            <p class="muted">Bu ödev yalnız Türkiye kataloğunu içeriyor.</p>
            <PbButton @click="saveCountry">Türkiye ile devam et</PbButton>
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
