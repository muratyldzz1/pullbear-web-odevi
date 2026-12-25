<script setup lang="ts">
import type { ProductPage } from '~/types'
const props = defineProps<{ results?: boolean }>()
const ui = useUiStore(),
  route = useRoute(),
  q = ref(''),
  term = useDelay(q),
  queries = ref<string[]>([])
const submitted = computed(() =>
  props.results && typeof route.query.q === 'string' ? route.query.q : '',
)
watch(
  submitted,
  (v) => {
    q.value = v
  },
  { immediate: true },
)
const { data, status, refresh } = useFetch<ProductPage>('/products', {
  baseURL: useRuntimeConfig().public.apiBase,
  key: props.results ? 'search-options' : 'search-preview',
  query: computed(() => ({
    q: term.value.trim(),
    gender: props.results ? route.query.gender : ui.gender,
    limit: 12,
  })),
  server: false,
})
const terms = computed(() => {
  const word = q.value.trim()
  if (!word) return queries.value
  const options = [
    word,
    ...(data.value?.items || [])
      .map((p) => p.name)
      .filter((s) => normalizeSearch(s).includes(normalizeSearch(word))),
  ]
  return [...new Map(options.map((s) => [normalizeSearch(s), s])).values()].slice(0, 5)
})
function parts(label: string) {
  const start = normalizeSearch(label).indexOf(normalizeSearch(q.value))
  if (start < 0 || !q.value.trim()) return [label, '', '']
  const end = start + q.value.trim().length
  return [label.slice(0, start), label.slice(start, end), label.slice(end)]
}
onMounted(() => {
  try {
    const old: unknown = JSON.parse(localStorage.getItem('pb-search') || '[]')
    if (Array.isArray(old)) queries.value = old.filter((x) => typeof x === 'string').slice(0, 5)
  } catch {
    queries.value = []
  }
})
function save(words: string[]) {
  queries.value = words
  try {
    if (words.length) localStorage.setItem('pb-search', JSON.stringify(words))
    else localStorage.removeItem('pb-search')
  } catch {
    /* Oturum boyunca bellekte kalır. */
  }
}
function search(word = q.value) {
  const query = word.trim()
  if (query) save([query, ...queries.value.filter((x) => x !== query)].slice(0, 5))
  q.value = query
  ui.open('')
  navigateTo({
    path: '/arama',
    query: { q: query, gender: props.results ? route.query.gender : ui.gender },
  })
}
</script>
<template>
  <StoreHeader v-if="!results" />
  <section :class="['search-page', { submitted: results }]">
    <div class="search-top"><SearchBar v-model="q" :focus="!results" @search="search()" /></div>
    <div class="search-terms">
      <button v-for="s in terms" :key="s" @click="search(s)">
        {{ parts(s)[0] }}<b>{{ parts(s)[1] }}</b
        >{{ parts(s)[2] }}
      </button>
      <button v-if="!q && queries.length" class="under" @click="save([])">Geçmişi sil</button>
    </div>
    <template v-if="!results">
      <div class="between">
        <b>Sana özel önerimiz</b
        ><button v-if="q" class="under" @click="search()">Tüm sonuçları gör</button>
      </div>
      <ContentState
        :busy="status === 'pending'"
        :failed="status === 'error'"
        :empty="!data?.items.length"
        @retry="refresh()"
      >
        <ProductPicks :items="data?.items || []" mode="search" />
      </ContentState>
    </template>
  </section>
</template>
