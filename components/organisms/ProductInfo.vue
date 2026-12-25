<script setup lang="ts">
import type { Product } from '~/types'
const props = defineProps<{ item: Product; size: string }>()
const ui = useUiStore()
const code = computed(() => props.item.reference || props.item.images[0]?.match(/yerel\/0(\d{10})/)?.[1] || props.item.id)
const manual = ref(false)
async function copyRef() {
  try {
    await navigator.clipboard.writeText(code.value)
    ui.toast('Referans kopyalandı')
  } catch {
    manual.value = true
  }
}
</script>
<template>
  <div class="product-info">
    <div class="between">
      <span>Ref. {{ code }} · {{ item.color }}</span
      ><button class="under row" @click="copyRef"><PbIcon name="Copy" :size="14" />Kopyala</button>
    </div>
    <input
      v-if="manual"
      class="text-input"
      :value="code"
      readonly
      aria-label="Ürün referansı"
      @focus="($event.target as HTMLInputElement).select()"
    />
    <details class="care">
      <summary class="between">İçerik ve bakım<PbIcon name="ChevronRight" /></summary>
      <div>
        <b>Bileşim</b>
        <p>{{ item.fabric }}</p>
        <b>Bakım</b>
        <p>İç etiketteki yıkama ve kurutma işaretlerini izleyin.</p>
        <PbLink to="/hizmetler#bakim">Giysi bakımı</PbLink>
      </div>
    </details>
    <button class="between" @click="ui.detail('stores', item, size)">
      Mağazada stok durumu<PbIcon name="ChevronRight" />
    </button>
    <button class="between" @click="ui.detail('shipping', item, size)">
      Kargolar ve iadeler<PbIcon name="ChevronRight" />
    </button>
  </div>
</template>
