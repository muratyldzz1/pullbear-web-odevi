<script setup lang="ts">
useMeta('Yeni koleksiyon 2026')
const catalog = useCatalogStore(),
  ui = useUiStore(),
  reference = useReference()
</script>
<template>
  <section class="hero">
    <ContentState
      :busy="!catalog.data && !catalog.error"
      :empty="catalog.data?.banners.length === 0"
      :failed="catalog.error"
      @retry="catalog.load"
      ><NuxtLink
        v-for="b in catalog.data?.banners"
        :key="b.gender"
        :to="'/' + b.gender"
        @click="ui.gender = b.gender"
        ><img
          :src="reference ? '/yerel/' + (b.gender === 'kadin' ? 'woman' : 'man') + '.jpg' : b.image"
          alt=""
          fetchpriority="high"
        /><span>{{ b.title }}</span></NuxtLink
      ></ContentState
    >
  </section>
</template>
