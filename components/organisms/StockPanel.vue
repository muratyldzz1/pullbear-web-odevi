<script setup lang="ts">
import type { Product } from '~/types'
const props = defineProps<{ item: Product; selected: string }>()
const catalog = useCatalogStore()
const size = ref(props.selected || props.item.sizes[0]),
  search = ref(''),
  onlyAvailable = ref(false)
const results = computed(() =>
  (catalog.data?.stores || [])
    .map((branch, i) => ({
      ...branch,
      available: demoStock(i, props.item, size.value),
    }))
    .filter(
      (b) =>
        (!onlyAvailable.value || b.available) &&
        normalizeSearch([b.city, b.name, b.area].join(' ')).includes(normalizeSearch(search.value)),
    ),
)
</script>
<template>
  <section>
    <p>{{ item.name }} · {{ item.color }}</p>
    <SizePicker v-model="size" :sizes="item.sizes" />
    <FormField v-model="search" type="search" label="Şehir, ilçe veya mağaza" />
    <FormAgree v-model="onlyAvailable">Yalnızca stokta olanlar</FormAgree>
    <p class="muted" role="status">Örnek stok · {{ results.length }} mağaza</p>
    <p v-if="!results.length">Aramana uygun mağaza bulunamadı.</p>
    <SectionFold
      v-for="branch in results"
      :key="branch.name"
      :title="branch.city + ' / ' + branch.name + ' · ' + (branch.available ? 'Mevcut' : 'Tükendi')"
    >
      {{ branch.area }} · {{ branch.hours }}
      <p>Seçili beden {{ size }}</p>
      <NuxtLink class="under" :to="{ path: '/magazalar', query: { sube: branchSlug(branch) } }"
        >Mağaza bilgileri</NuxtLink
      ></SectionFold
    >
  </section>
</template>
