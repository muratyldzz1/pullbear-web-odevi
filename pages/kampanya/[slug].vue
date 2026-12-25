<script setup lang="ts">
const slug = String(useRoute().params.slug)
const catalog = useCatalogStore()
const selected = catalog.data?.campaigns.find((x) => x.slug === slug)
if (!selected && catalog.data) throw createError({ statusCode: 404, fatal: true })
const title = selected?.name || 'Koleksiyon'
useMeta(title)
const { data, status, refresh } = await useListing({ campaign: slug })
</script>
<template>
  <ListingView :title="title" :result="data" :status="status" @retry="refresh()" />
</template>
