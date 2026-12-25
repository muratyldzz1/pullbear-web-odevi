<script setup lang="ts">
import type { Product } from '~/types'
const ui = useUiStore(),
  q = ref(''),
  term = useDelay(q),
  baseURL = useRuntimeConfig().public.apiBase
const { data, status, refresh } = useAsyncData(
  'suggestions',
  () => $fetch<Product[]>('/suggestions', { baseURL, query: { q: term.value, gender: ui.gender } }),
  { watch: [term, () => ui.gender] },
)
const queries = ref<string[]>([])
onMounted(() => {
  try {
    const old = JSON.parse(localStorage.getItem('pb-search') || '[]')
    if (Array.isArray(old)) queries.value = old.filter((x) => typeof x === 'string').slice(0, 5)
  } catch {
    queries.value = []
  }
})
function clear() {
  queries.value = []
  localStorage.removeItem('pb-search')
}
function search(word = q.value) {
  const query = word.trim()
  if (query)
    localStorage.setItem(
      'pb-search',
      JSON.stringify([query, ...queries.value.filter((x) => x !== query)].slice(0, 5)),
    )
  ui.open('')
  navigateTo({ path: '/arama', query: { q: query, gender: ui.gender } })
}
</script>
<template>
  <section class="search-page">
    <div class="search-top">
      <SearchBar v-model="q" @search="search()" /><button v-if="q" class="under" @click="q = ''">
        Temizle</button
      ><button aria-label="Kapat" @click="ui.open('')"><PbIcon name="X" :size="21" /></button>
    </div>
    <div class="search-terms">
      <button
        v-for="g in ['kadin', 'erkek'] as const"
        :key="g"
        :aria-pressed="g === ui.gender"
        @click="ui.gender = g"
      >
        {{ g === 'kadin' ? 'KADIN' : 'ERKEK' }}
      </button>
      <template v-if="!q"
        ><button
          v-for="s in queries.length ? queries : ['Jean', 'Ceket', 'Tişört', 'Sweatshirt']"
          :key="s"
          @click="search(s)"
        >
          {{ s }}</button
        ><button v-if="queries.length" class="under" @click="clear">Geçmişi sil</button></template
      >
      <template v-else
        ><button
          v-for="s in [...new Set([q, ...(data || []).map((x) => x.name)])].slice(0, 5)"
          :key="s"
          @click="search(s)"
        >
          {{ s }}
        </button></template
      >
    </div>
    <div class="between">
      <b>Sana özel önerimiz</b><button class="under" @click="search()">Tüm sonuçları gör</button>
    </div>
    <ContentState
      :busy="status === 'pending'"
      :failed="status === 'error'"
      :empty="!data?.length"
      @retry="refresh()"
      ><div class="suggest-grid">
        <NuxtLink v-for="p in data" :key="p.id" :to="'/urun/' + p.id"
          ><PbImage :src="p.images[0]" :alt="p.name" />{{ p.name }}<br /><PbPrice :price="p.price"
        /></NuxtLink></div
    ></ContentState>
  </section>
</template>
