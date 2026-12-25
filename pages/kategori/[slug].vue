<script setup lang="ts">
const slug = String(useRoute().params.slug)
const catalog = useCatalogStore()
const selected = catalog.data?.categories.find((x) => x.slug === slug)
const all = slug === 'yeni'
if (!all && !selected && catalog.data) throw createError({ statusCode: 404, fatal: true })
const title = all ? 'Yeni Ürünler' : selected?.name || 'Koleksiyon'
useMeta(title)
const { data, status, refresh } = await useListing({ category: all ? undefined : slug })
</script>
<template>
  <ListingView :title="title" :result="data" :status="status" @retry="refresh()" />
</template>
