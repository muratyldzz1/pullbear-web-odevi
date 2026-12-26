<script setup lang="ts">
definePageMeta({
  middleware: [
    (to) => {
      if (to.query.secim === '1') return
      const gender = to.query.gender === 'kadin' ? 'kadin' : 'erkek'
      return navigateTo({ path: '/' + gender, query: to.query, hash: to.hash }, { replace: true })
    },
  ],
})
useMeta('Koleksiyon seçimi')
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
