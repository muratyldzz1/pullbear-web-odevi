<script setup lang="ts">
const route = useRoute()
const title = computed(() => (route.query.q ? '“' + route.query.q + '” için sonuçlar' : 'Tüm ürünler'))
useMeta(title)
const { data, status, refresh } = await useListing({})
</script>
<template>
  <div>
    <SearchPanel results /><ListingView
      :title="title"
      :result="data"
      :status="status"
      @retry="refresh()"
    />
  </div>
</template>
