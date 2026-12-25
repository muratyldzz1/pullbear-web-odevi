<script setup lang="ts">
import type { Panel } from '~/types'
const ui = useUiStore(),
  modal = ref<HTMLDialogElement>(),
  analytics = ref(false)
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
  sizes: 'Beden rehberi',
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
      modal.value.querySelector('input')?.focus()
    }
    if (p === 'preferences') analytics.value = localStorage.getItem('analytics') === 'yes'
  },
  { immediate: true },
)
function preference() {
  localStorage.setItem('analytics', analytics.value ? 'yes' : 'no')
  close()
  ui.toast('Tercihlerin kaydedildi')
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
      ><template v-else>
        <PanelTitle :title="titles[ui.panel]" @close="close" />
        <div class="panel-body">
          <SearchPanel v-if="ui.panel === 'search'" /><AuthForm
            v-else-if="ui.panel === 'login'"
            mode="login"
            modal
          /><BasketPanel v-else-if="ui.panel === 'cart'" /><AddressForm
            v-else-if="ui.panel === 'address'"
          /><FilterPanel v-else-if="ui.panel === 'filter'" />
          <template v-else-if="ui.panel === 'quick' && ui.quick"
            ><NuxtLink :to="'/urun/' + ui.quick.id" class="quick-image" @click="close"
              ><PbImage :src="ui.quick.images[0]" :alt="ui.quick.name" /></NuxtLink
            ><ProductBuy :item="ui.quick" quick /><PbLink :to="'/urun/' + ui.quick.id" @click="close"
              >Ürünün tamamını gör</PbLink
            ></template
          >
          <template v-else-if="ui.panel === 'access'"
            ><FormAgree v-model="ui.large">Büyük yazı</FormAgree
            ><FormAgree v-model="ui.contrast">Yüksek kontrast</FormAgree></template
          >
          <template v-else-if="ui.panel === 'preferences'"
            ><p>
              Sepetini ve oturumunu hatırlamak için tarayıcı depolaması kullanıyoruz. Bu demoda harici
              izleme yapılmaz.
            </p>
            <FormAgree v-model="analytics">İsteğe bağlı analiz izni</FormAgree
            ><PbButton @click="preference">Kaydet</PbButton></template
          >
          <template v-else-if="ui.panel === 'country'"
            >Türkiye · Türkçe · TL
            <p>Bu eğitim sürümünde yalnızca Türkiye kataloğu bulunuyor.</p></template
          >
          <template v-else-if="ui.panel === 'sizes'"
            ><p>Örnek ölçüler (cm)</p>
            <p v-for="(s, i) in ['XS', 'S', 'M', 'L', 'XL']" :key="s">
              {{ s }} / {{ 32 + i * 2 }} · Göğüs {{ 82 + 5 * i }} · Bel {{ 64 + 5 * i }}
            </p></template
          >
          <template v-else-if="ui.panel === 'stores'"
            ><p>Örnek stok bilgisi</p>
            <div v-for="(store, i) in useCatalogStore().data?.stores" :key="store.name">
              <PbRule />{{ store.city }} · {{ store.name }} — {{ i % 3 ? 'Mevcut' : 'Tükendi' }}
            </div></template
          >
        </div></template
      >
    </div>
  </dialog>
</template>
