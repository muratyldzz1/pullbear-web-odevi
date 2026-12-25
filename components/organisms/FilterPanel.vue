<script setup lang="ts">
const route = useRoute(),
  ui = useUiStore()
const filters = reactive({
  sort: String(route.query.sort || ''),
  size: String(route.query.size || ''),
  color: String(route.query.color || ''),
})
const groups = {
  size: [
    'XS',
    'S',
    'M',
    'L',
    'XL',
    '32',
    '34',
    '35',
    '36',
    '37',
    '38',
    '39',
    '40',
    '41',
    '42',
    '43',
    '44',
    '45',
    'Tek',
  ],
  color: [
    'Siyah',
    'Beyaz',
    'Ekru',
    'Mavi',
    'Gri',
    'Haki',
    'Bej',
    'Kahverengi',
    'Kırmızı',
    'Bordo',
    'Lacivert',
    'Yeşil',
    'Gümüş',
    'Altın',
  ],
}
function apply() {
  ui.open('')
  navigateTo({
    path: route.path,
    query: {
      ...route.query,
      sort: filters.sort || undefined,
      size: filters.size || undefined,
      color: filters.color || undefined,
      page: undefined,
    },
  })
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
        @click="filters.sort = filters.sort === s ? '' : s"
        >{{ s === 'asc' ? 'Artan Fiyat' : 'Azalan Fiyat' }}</PbChoice
      >
    </div>
    <div v-for="(values, key) in groups" :key="key">
      <b>{{ key === 'size' ? 'Beden' : 'Renk' }}</b>
      <div class="options">
        <PbChoice
          v-for="s in values"
          :key="s"
          :selected="filters[key] === s"
          @click="filters[key] = filters[key] === s ? '' : s"
          >{{ s }}</PbChoice
        >
      </div>
    </div>
    <div class="filter-foot">
      <PbButton>Ürünleri görüntüle</PbButton
      ><PbButton
        type="button"
        outline
        @click="
          filters.sort = filters.size = filters.color = '';
          apply()
        "
        >Filtreleri sil</PbButton
      >
    </div>
  </form>
</template>
