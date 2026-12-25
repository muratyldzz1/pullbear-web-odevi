<script setup lang="ts">
import type { ProductPage } from '~/types'
const props = defineProps<{ title: string; result?: ProductPage | null; status: string }>()
defineEmits<{ retry: [] }>()
const route = useRoute(),
  ui = useUiStore(),
  compact = ref(false)
const catalog = useCatalogStore()
const expanded = ref(false)
const packed = useRuntimeConfig().public.reference === 'local'
const search = computed(() => route.path === '/arama')
const order = ['sweatshirt', 'tisort', 'pantolon', 'ceket', 'gomlek', 'jean', 'denim', 'basic']
function priority(slug: string) {
  const i = order.indexOf(slug)
  return i < 0 ? order.length : i
}
const categories = computed(() => {
  const visible =
    catalog.data?.categories.filter((c) => props.result?.availableCategories?.includes(c.slug)) || []
  return route.path === '/marka/stwd'
    ? visible.sort((a, b) => priority(a.slug) - priority(b.slug))
    : visible
})
const tabbed = computed(() => route.path.startsWith('/kampanya/') || route.path === '/marka/stwd')
function categoryLink(category?: string) {
  return { path: route.path, query: { ...route.query, category, page: undefined } }
}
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
  <section class="listing" :class="{ tabbed, 'search-results': search }">
    <div class="toolbar">
      <h1 :class="{ offscreen: tabbed || search }">{{ title }}</h1>
      <nav v-if="tabbed" :aria-label="title" class="cat-tabs">
        <NuxtLink :to="categoryLink()" :aria-current="!route.query.category ? 'page' : undefined"
          >Tümünü gör</NuxtLink
        >
        <NuxtLink
          v-for="c in categories.slice(0, 6)"
          :key="c.slug"
          :to="categoryLink(c.slug)"
          :aria-current="route.query.category === c.slug ? 'page' : undefined"
          >{{ c.name }}</NuxtLink
        >
        <button
          v-if="categories.length > 6"
          aria-label="Diğer kategoriler"
          :aria-expanded="expanded"
          aria-controls="more-tabs"
          @click="expanded = !expanded"
        >
          <PbIcon :name="expanded ? 'Minus' : 'Plus'" />
        </button>
      </nav>
      <div>
        <button v-if="!search" class="view-switch" @click="compact = !compact">
          Görünüm <span>{{ compact ? 2 : 4 }}</span><i>{{ compact ? 1 : 2 }}</i
          ><em>{{ compact ? 2 : 3 }}</em></button
        ><button @click="ui.open('filter')">Filtrele{{ active.length ? ' •' : '' }}</button>
      </div>
    </div>
    <nav
      v-if="tabbed && categories.length > 6"
      v-show="expanded"
      id="more-tabs"
      class="cat-tabs extra-tabs"
      aria-label="Ek kategoriler"
    >
      <NuxtLink
        v-for="c in categories.slice(6)"
        :key="c.slug"
        :to="categoryLink(c.slug)"
        :aria-current="route.query.category === c.slug ? 'page' : undefined"
        >{{ c.name }}</NuxtLink
      >
    </nav>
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
            : (names[key] || '') +
              (key === 'sale'
                ? ''
                : key === 'category'
                  ? categories.find((c) => c.slug === route.query[key])?.name || route.query[key]
                  : route.query[key])
        }}
        ×
      </button>
    </div>
    <ContentState
      :busy="status === 'pending'"
      :failed="status === 'error'"
      :empty="!result?.items.length"
      :message="packed ? 'Bu seçkide eşleşen ürün bulunamadı.' : undefined"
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

<style scoped>
@media (min-width: 1001px) {
  .tabbed {
    padding-inline: 4.4vw;
  }
  .tabbed .toolbar {
    margin-bottom: 9px;
  }
}
.offscreen {
  position: absolute;
  clip-path: inset(50%);
  width: 1px;
  height: 1px;
  overflow: hidden;
}
.cat-tabs {
  display: flex;
  max-width: 100%;
  overflow-x: auto;
  white-space: nowrap;
  gap: 22px;
  align-items: center;
  scrollbar-width: none;
  padding: 5px 0;
  font-size: 13px;
}
.extra-tabs {
  margin: -4px auto 12px;
  width: fit-content;
  min-height: 32px;
}
.cat-tabs a[aria-current='page'] {
  font-weight: bold;
}
.cat-tabs button {
  display: flex;
  position: sticky;
  right: 0;
  background: #fff;
  padding: 7px;
}
@media (max-width: 740px) {
  .cat-tabs {
    gap: 14px;
  }
}
</style>
