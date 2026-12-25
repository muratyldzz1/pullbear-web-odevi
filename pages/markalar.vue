<script setup lang="ts">
import type { ProductPage } from '~/types'
useMeta('Markalar')
const catalog = useCatalogStore(),
  baseURL = useRuntimeConfig().public.apiBase
const { data, status, refresh } = await useAsyncData('brand-covers', async () =>
  Promise.all(
    (catalog.data?.brands || []).map(async (brand) => {
      const page = await $fetch<ProductPage>('/products', {
        baseURL,
        query: { brand: brand.slug, limit: 1 },
      })
      return { ...brand, photo: page.items[0]?.images[0], total: page.total }
    }),
  ),
)
async function retry() {
  if (!catalog.data) await catalog.load()
  await refresh()
}
</script>
<template>
  <section class="brands">
    <PbTitle>Markalar</PbTitle>
    <ContentState
      :failed="catalog.error || status === 'error'"
      :busy="status === 'pending'"
      :empty="!data?.length"
      @retry="retry"
    >
      <div class="brand-list">
        <NuxtLink v-for="b in data" :key="b.slug" :to="'/marka/' + b.slug"
          ><PbImage v-if="b.photo" :src="b.photo" :alt="b.name" loading="lazy" />
          <div class="between">
            <b>{{ b.name }}</b
            ><span>{{ b.total }} ürün <PbIcon name="ChevronRight" :size="12" /></span></div
        ></NuxtLink>
      </div>
    </ContentState>
  </section>
</template>
<style scoped>
.brands {
  margin: 42px auto 100px;
  padding: 0 var(--gutter);
}
.brands .title {
  text-align: center;
}
.brand-list {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 38px 12px;
}
.brand-list img {
  height: auto;
  aspect-ratio: 3/4;
  background: #eee;
}
.brand-list .between {
  font-size: 13px;
  margin-top: 14px;
  flex-wrap: wrap;
}
.brand-list span {
  color: #666;
}
@media (max-width: 800px) {
  .brand-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
