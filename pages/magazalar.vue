<script setup lang="ts">
import type { Branch } from '~/types'
const q = ref(''),
  route = useRoute()
const { data, status, refresh } = await useFetch<Branch[]>('/stores', {
  baseURL: useRuntimeConfig().public.apiBase,
})
const selected = computed(() => data.value?.find((b) => branchSlug(b) === route.query.sube))
useMeta(() => (selected.value ? selected.value.name + ' · ' + selected.value.city : 'Mağazalar'))
const results = computed(() =>
  (data.value || []).filter((b) =>
    normalizeSearch([b.city, b.name, b.area].join(' ')).includes(normalizeSearch(q.value)),
  ),
)
function switchBranch() {
  q.value = ''
  window.scrollTo(0, 0)
}
const cities = computed(() =>
  [...new Set(results.value.map((b) => b.city))].sort((a, b) => a.localeCompare(b, 'tr')),
)
</script>
<template>
  <div>
    <BranchDetail
      v-if="selected"
      :key="selected.name"
      :branch="selected"
      :index="data?.indexOf(selected) ?? -1"
    />
    <section :class="selected ? 'all-branches' : 'narrow'">
      <h2 v-if="selected">Tüm mağazalar</h2>
      <PbTitle v-else>Mağazalar</PbTitle>
      <p class="muted">
        {{ route.query.sube && !selected && status === 'success' ? 'Şube bulunamadı. ' : '' }}Örnek
        mağaza verileri
      </p>
      <FormField label="Şehir, ilçe veya mağaza" v-model="q" />
      <ContentState
        :busy="status === 'pending'"
        :failed="status === 'error'"
        :empty="!results.length"
        message="Bu konumda mağaza bulunamadı."
        @retry="refresh()"
      >
        <details v-for="city in cities" :key="city" class="fold" :open="!!q || !selected">
          <summary class="between">{{ city }}<PbIcon name="Plus" /></summary>
          <NuxtLink
            v-for="b in results.filter((b) => b.city === city)"
            :key="b.name"
            class="branch-link between"
            :to="{ path: '/magazalar', query: { sube: branchSlug(b) } }"
            @click="switchBranch"
          >
            <span
              ><b>{{ b.name }}</b
              ><br />{{ b.area }} · {{ b.hours }}</span
            ><PbIcon name="ChevronRight"
          /></NuxtLink>
        </details>
      </ContentState>
    </section>
  </div>
</template>
<style scoped>
.all-branches {
  margin: 64px 5.5vw 80px;
  max-width: 900px;
}
.branch-link {
  padding: 14px 2px;
  line-height: 1.7;
}
</style>
