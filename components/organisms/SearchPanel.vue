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
    suggestions: !props.results && !term.value.trim() ? '1' : undefined,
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
const photoMessage = ref('')
const readingPhoto = ref(false)
async function searchPhoto(file: File) {
  if (readingPhoto.value) return
  readingPhoto.value = true
  photoMessage.value = 'Fotoğrafın rengi inceleniyor…'
  try {
    const color = await photoColor(file)
    if (q.value || (!props.results && ui.panel !== 'search')) return
    photoMessage.value = 'Fotoğraftaki baskın renge göre sonuçlar · ' + color
    q.value = color
    if (props.results) search(color)
  } catch {
    photoMessage.value = 'Fotoğraf okunamadı. En fazla 10 MB boyutunda JPG, PNG veya WebP seç.'
  } finally {
    readingPhoto.value = false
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
  <StoreHeader v-if="!results" search-panel />
  <section :class="['search-page', { submitted: results }]">
    <div class="search-top">
      <SearchBar
        v-model="q"
        :focus="!results"
        :reading="readingPhoto"
        @update:model-value="photoMessage = ''"
        @photo="searchPhoto"
        @search="search()"
      />
    </div>
    <p v-if="photoMessage" class="photo-status" role="status">{{ photoMessage }}</p>
    <div v-if="terms.length || results" class="search-terms">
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
        <ProductPicks :items="data?.items || []" mode="search" :suggestions="!term.trim()" />
      </ContentState>
    </template>
  </section>
</template>
