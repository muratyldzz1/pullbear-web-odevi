<script setup lang="ts">
import type { Product } from '~/types'
const id = String(useRoute().params.id),
  baseURL = useRuntimeConfig().public.apiBase
const { data, error, status, refresh } = await useAsyncData('product:' + id, async () => {
  const p = await $fetch<Product>('/products/' + id, { baseURL })
  const similar = await $fetch<Product[]>('/products/' + id + '/similar', { baseURL })
  return { p, similar }
})
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, fatal: true })
useMeta(
  () => data.value?.p.name || 'Ürün',
  'Beden, fiyat ve kumaş detaylarını incele.',
  () => data.value?.p.images[0],
)
const zoom = ref<HTMLDialogElement>(),
  photo = ref('')
function enlarge(src: string) {
  photo.value = src
  zoom.value?.showModal()
}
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
          <div class="gallery">
            <button
              v-for="(img, i) in data.p.images"
              :key="img"
              :aria-label="'Fotoğrafı büyüt ' + (i + 1)"
              @click="enlarge(img)"
            >
              <PbImage :src="img" :alt="data.p.name" />
            </button>
          </div>
          <aside><ProductBuy :item="data.p" /><ReviewBox :item="data.p" /></aside>
        </div>
        <div class="listing">
          <h2>Benzer ürünler</h2>
          <ProductGrid :items="data.similar" />
        </div>
        <dialog ref="zoom" class="zoom" @click="zoom?.close()">
          <button aria-label="Kapat"><PbIcon name="X" :size="27" /></button
          ><PbImage v-if="photo" :src="photo" :alt="data.p.name" /></dialog></template
    ></ContentState>
  </section>
</template>
