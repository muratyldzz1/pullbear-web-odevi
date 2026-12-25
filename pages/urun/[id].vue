<script setup lang="ts">
const size = ref('')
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
          <ProductInfo :item="data.p" :size="size" />
          <ProductGallery :key="data.p.id" :item="data.p" />
          <aside><ProductBuy :key="data.p.id" :item="data.p" v-model="size" /></aside>
        </div>
        <div class="listing" id="stil">
          <h2>Stilini tamamla</h2>
          <ProductGrid :items="data.look" />
          <div class="review-area">
            <ClientOnly><ReviewBox :item="data.p" /></ClientOnly>
          </div>
          <h2>Sana özel önerimiz</h2>
          <ProductGrid :items="data.similar" />
        </div> </template
    ></ContentState>
  </section>
</template>
