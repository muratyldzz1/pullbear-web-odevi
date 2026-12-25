<script setup lang="ts">
import type { Product } from '~/types'
const ui = useUiStore(),
  q = ref(''),
  term = useDelay(q),
  baseURL = useRuntimeConfig().public.apiBase
const { data, status, refresh } = useAsyncData(
  'suggestions',
  () => $fetch<Product[]>('/suggestions', { baseURL, query: { q: term.value } }),
  { watch: [term] },
)
function search() {
  ui.open('')
  navigateTo({ path: '/arama', query: { q: q.value.trim() } })
}
</script>
<template>
  <section>
    <SearchBar v-model="q" @search="search" />
    <div class="suggest">
      <b>{{ q ? 'Öneriler' : 'Popüler aramalar' }}</b>
      <div v-if="!q" class="options">
        <button
          v-for="word in ['Jean', 'Ceket', 'Tişört', 'Sweatshirt']"
          :key="word"
          class="under"
          @click="
            q = word;
            search()
          "
        >
          {{ word }}
        </button>
      </div>
      <ContentState
        :busy="status === 'pending'"
        :failed="status === 'error'"
        :empty="!data?.length"
        @retry="refresh()"
        ><NuxtLink
          v-for="item in data"
          :key="item.id"
          :to="'/urun/' + item.id"
          class="suggest-line"
          @click="ui.open('')"
          ><PbImage :src="item.images[0]" :alt="item.color" /><span>{{ item.name }}</span
          ><PbPrice :price="item.price" /></NuxtLink></ContentState
      ><PbButton @click="search">Tüm sonuçları gör</PbButton>
    </div>
  </section>
</template>
