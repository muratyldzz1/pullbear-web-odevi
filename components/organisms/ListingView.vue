<script setup lang="ts">
import type { ProductPage } from '~/types'
defineProps<{ title: string; result?: ProductPage | null; status: string }>()
defineEmits<{ retry: [] }>()
const route = useRoute(),
  ui = useUiStore(),
  compact = ref(false)
const active = computed(() =>
  ['size', 'sort', 'color', 'min', 'max', 'category', 'sale', 'material'].filter((k) => route.query[k]),
)
const names: Record<string, string> = { min: 'En az ', max: 'En çok ', sale: 'İndirimli' }
function page(p: number) {
  navigateTo({ path: route.path, query: { ...route.query, page: p } })
  window.scrollTo(0, 0)
}
</script>
<template>
  <section class="listing">
    <div class="toolbar">
      <h1>{{ title }}</h1>
      <div>
        <button class="view-switch" @click="compact = !compact">
          Görünüm <span>{{ compact ? 2 : 4 }}</span><i>{{ compact ? 1 : 2 }}</i
          ><em>{{ compact ? 2 : 3 }}</em></button
        ><button @click="ui.open('filter')">Filtrele{{ active.length ? ' •' : '' }}</button>
      </div>
    </div>
    <div v-if="active.length" class="options">
      <button
        v-for="key in active"
        :key="key"
        class="under"
        @click="
          navigateTo({ path: route.path, query: { ...route.query, [key]: undefined, page: undefined } })
        "
      >
        {{
          key === 'sort'
            ? route.query.sort === 'asc'
              ? 'Artan fiyat'
              : 'Azalan fiyat'
            : (names[key] || '') + (key === 'sale' ? '' : route.query[key])
        }}
        ×
      </button>
    </div>
    <ContentState
      :busy="status === 'pending'"
      :failed="status === 'error'"
      :empty="!result?.items.length"
      @retry="$emit('retry')"
      ><template v-if="result"
        ><ProductGrid :items="result.items" :compact="compact" /><PagerBar
          :page="result.page"
          :pages="result.pages"
          @change="page"
        />
        <p class="center muted">{{ result.total }} ürün</p></template
      ></ContentState
    >
  </section>
</template>
