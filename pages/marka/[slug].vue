<script setup lang="ts">
const slug = String(useRoute().params.slug)
const ui = useUiStore()
if (slug === 'stwd') ui.gender = 'erkek'
const catalog = useCatalogStore()
const selected = catalog.data?.brands.find((x) => x.slug === slug)
if (!selected && catalog.data) throw createError({ statusCode: 404, fatal: true })
const title = selected?.name || 'Koleksiyon'
useMeta(title)
const { data, status, refresh } = await useListing({ brand: slug })
</script>
<template>
  <ListingView :title="title" :result="data" :status="status" @retry="refresh()" />
</template>
