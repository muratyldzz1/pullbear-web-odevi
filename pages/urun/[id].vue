<script setup lang="ts">
const id = String(useRoute().params.id)
const { data, error, status, refresh } = await useProduct(id)
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, fatal: true })
useMeta(
  () => data.value?.p.name || 'Ürün',
  'Beden, fiyat ve kumaş detaylarını incele.',
  () => data.value?.p.images[0],
)
</script>
<template>
  <section>
    <ContentState
      :busy="status === 'pending'"
      :failed="status === 'error'"
      :empty="!data"
      @retry="refresh()"
      ><template v-if="data"
        ><div class="product-layout">
          <ProductGallery :key="data.p.id" :item="data.p" />
          <aside>
            <ProductBuy :item="data.p" /><ClientOnly><ReviewBox :item="data.p" /></ClientOnly>
          </aside>
        </div>
        <div class="listing">
          <h2>Benzer ürünler</h2>
          <ProductGrid :items="data.similar" />
        </div> </template
    ></ContentState>
  </section>
</template>
