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
      available: (i + props.item.sizes.indexOf(size.value) + Number(props.item.id)) % 3 !== 0,
    }))
    .filter(
      (b) =>
        (!onlyAvailable.value || b.available) &&
        [b.city, b.name, b.area]
          .join(' ')
          .toLocaleLowerCase('tr')
          .replaceAll('ı', 'i')
          .includes(search.value.trim().toLocaleLowerCase('tr').replaceAll('ı', 'i')),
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
    </SectionFold>
  </section>
</template>
