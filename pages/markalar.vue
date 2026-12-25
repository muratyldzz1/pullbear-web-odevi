<script setup lang="ts">
useMeta('Markalar')
const catalog = useCatalogStore()
</script>
<template>
  <section class="narrow">
    <PbTitle>Markalar</PbTitle
    ><ContentState
      :failed="catalog.error"
      :busy="!catalog.error && !catalog.data"
      :empty="!catalog.data?.brands.length"
      @retry="catalog.load"
      ><NuxtLink
        class="list-link between"
        v-for="b in catalog.data?.brands"
        :key="b.slug"
        :to="'/marka/' + b.slug"
        >{{ b.name }}<PbIcon name="ChevronRight" /></NuxtLink
    ></ContentState>
  </section>
</template>
