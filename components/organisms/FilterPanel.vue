<script setup lang="ts">
import type { ProductPage, Filter } from '~/types'
const route = useRoute(),
  ui = useUiStore(),
  catalog = useCatalogStore()
const base = useRuntimeConfig().public.apiBase
const packed = useRuntimeConfig().public.reference === 'local'
const fields = ['sort', 'size', 'color', 'min', 'max', 'sale', 'category', 'material'] as const
const fixedCategory = route.path.startsWith('/kategori/') && route.params.slug !== 'yeni'
const filters = reactive(
  Object.fromEntries(fields.map((k) => [k, String(route.query[k] || '')])) as Record<
    (typeof fields)[number],
    string
  >,
)
const sections = [
  ['Giysi', [...(packed ? ['XXS'] : []), 'XS', 'S', 'M', 'L', 'XL', '32', '34', '36', '38', '40', '42', '44']],
  ['Ayakkabı', ['35', '36', '37', '38', '39', '40', '41', '42', '43', '44', '45']],
  ['Aksesuarlar', ['Tek', 'S', 'M']],
] as const
const colors = [
  'Siyah',
  'Beyaz',
  'Ekru',
  'Mavi',
  ...(packed ? ['Orta mavi', 'Orta gri', 'Antrasit', 'Mor', 'Lila', 'Çok renkli'] : []),
  'Gri',
  'Haki',
  'Bej',
  'Kahverengi',
  'Kırmızı',
  'Pembe',
  'Bordo',
  'Lacivert',
  'Yeşil',
  'Gümüş',
  'Altın',
]
const more = ref(false)
const invalid = computed(
  () => !!filters.min && !!filters.max && Number(filters.min) > Number(filters.max),
)
const query = computed(() => Object.fromEntries(fields.map((k) => [k, filters[k] || undefined])))
const count = ref<number>(),
  pending = ref(true)
watch(
  query,
  (next, _, onCleanup) => {
    const controller = new AbortController()
    const criteria: Filter = { ...next, limit: '1' }
    for (const key of ['gender', 'brand', 'q'] as const)
      if (typeof route.query[key] === 'string') criteria[key] = route.query[key]
    const slug = String(route.params.slug || '')
    if (fixedCategory) criteria.category = slug
    if (route.path.startsWith('/marka/')) criteria.brand = slug
    if (route.path.startsWith('/kampanya/')) criteria.campaign = slug
    pending.value = true
    const timer = setTimeout(async () => {
      try {
        const d = await $fetch<ProductPage>('/products', {
          baseURL: base,
          query: criteria,
          signal: controller.signal,
        })
        if (!controller.signal.aborted) count.value = d.total
      } catch {
        if (!controller.signal.aborted) count.value = undefined
      } finally {
        if (!controller.signal.aborted) pending.value = false
      }
    }, 160)
    onCleanup(() => {
      clearTimeout(timer)
      controller.abort()
    })
  },
  { immediate: true },
)

function toggle(key: (typeof fields)[number], s: string) {
  filters[key] = filters[key] === s ? '' : s
}
function apply() {
  if (invalid.value) return
  ui.open('')
  navigateTo({ path: route.path, query: { ...route.query, ...query.value, page: undefined } })
}
function reset() {
  for (const key of fields) filters[key] = ''
  apply()
}
</script>
<template>
  <form class="filters" @submit.prevent="apply">
    <b>Sırala</b>
    <div class="options">
      <PbChoice
        v-for="s in ['asc', 'desc']"
        :key="s"
        :selected="filters.sort === s"
        @click="toggle('sort', s)"
        >{{ s === 'asc' ? 'Artan Fiyat' : 'Azalan Fiyat' }}</PbChoice
      >
    </div>
    <div class="between">
      <b>Beden</b
      ><button type="button" :aria-expanded="more" aria-label="Tüm bedenler" @click="more = !more">
        <PbIcon :name="more ? 'Minus' : 'Plus'" />
      </button>
    </div>
    <div v-for="[label, sizes] in sections" :key="label">
      <span class="muted">{{ label }}</span>
      <div class="options">
        <PbChoice
          v-for="s in sizes.slice(0, more ? sizes.length : label === 'Ayakkabı' ? 7 : 10)"
          :key="s"
          :selected="filters.size === s"
          @click="toggle('size', s)"
          >{{ s === 'Tek' ? 'Tek Beden' : s }}</PbChoice
        >
      </div>
    </div>
    <b>Renk</b>
    <div class="options">
      <PbChoice
        v-for="s in colors"
        :key="s"
        :selected="filters.color === s"
        @click="toggle('color', s)"
        >{{ s }}</PbChoice
      >
    </div>
    <b>Fiyat</b>
    <div class="row">
      <label
        >En az (TL)<input
          class="text-input"
          type="number"
          min="0"
          max="99999"
          :value="filters.min"
          @input="filters.min = ($event.target as HTMLInputElement).value" /></label
      ><label
        >En çok (TL)<input
          class="text-input"
          type="number"
          min="0"
          max="99999"
          :value="filters.max"
          @input="filters.max = ($event.target as HTMLInputElement).value"
      /></label>
    </div>
    <PbError v-if="invalid" message="Alt sınır üst sınırı aşamaz." />
    <template v-if="!fixedCategory"
      ><b>Kategori</b>
      <div class="options">
        <PbChoice
          v-for="cat in catalog.data?.categories"
          :key="cat.slug"
          :selected="cat.slug === filters.category"
          @click="toggle('category', cat.slug)"
          >{{ cat.name }}</PbChoice
        >
      </div></template
    >
    <b>Özellikler</b>
    <div class="options">
      <PbChoice
        v-for="m in ['Denim', 'Dokuma', 'Karışım']"
        :key="m"
        :selected="filters.material === m"
        @click="toggle('material', m)"
        >{{ m }}</PbChoice
      >
    </div>
    <b>Promosyon</b
    ><label class="between"
      >İndirimli ürünler<input
        type="checkbox"
        role="switch"
        :checked="!!filters.sale"
        @change="toggle('sale', '1')"
    /></label>
    <div class="filter-foot">
      <PbButton :disabled="invalid">{{
        pending || count === undefined ? 'Ürünleri görüntüle' : count + ' ürün görüntüle'
      }}</PbButton><PbButton
        type="button"
        outline
        :disabled="!fields.some((k) => filters[k])"
        @click="reset"
        >Filtreleri sil</PbButton
      >
    </div>
  </form>
</template>
<style scoped>
.filters {
  font-size: 13px;
  padding-top: 26px;
}
.filters > .row,
.filters > .between,
.filters > label {
  margin: 20px 0 26px;
}
.filters > .options,
.filters > div > .options {
  gap: 4px;
  margin: 18px 0 32px;
}
.filters .choice {
  min-width: 26px;
  padding: 6px 5px;
}
.filters .row label {
  min-width: 0;
}
.filter-foot {
  width: 100%;
  position: sticky;
  bottom: 0;
  padding: 0;
  background: white;
  z-index: 2;
  font-size: 12px;
}
.filters {
  padding-bottom: 0;
}
</style>
