<script setup lang="ts">
import type { Branch } from '~/types'
useMeta('Mağazalar')
const q = ref(''),
  baseURL = useRuntimeConfig().public.apiBase
const { data, status, refresh } = await useFetch<Branch[]>('/stores', { baseURL })
const results = computed(() =>
  data.value?.filter((b) =>
    [b.city, b.area, b.name]
      .join(' ')
      .toLocaleLowerCase('tr')
      .replaceAll('ı', 'i')
      .includes(q.value.toLocaleLowerCase('tr').replaceAll('ı', 'i')),
  ),
)
</script>
<template>
  <section class="narrow">
    <PbTitle>Mağazalar</PbTitle><FormField label="Şehir, ilçe veya mağaza" v-model="q" />
    <p class="muted">Örnek mağaza verileri</p>
    <ContentState
      :busy="status === 'pending'"
      :failed="status === 'error'"
      :empty="!results?.length"
      message="Bu konumda mağaza bulunamadı."
      @retry="refresh()"
      ><div v-for="b in results" :key="b.name">
        <PbRule /><b>{{ b.name }} · {{ b.city }}</b>
        <p>{{ b.area }} / {{ b.hours }}</p>
      </div></ContentState
    >
  </section>
</template>
