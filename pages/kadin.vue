<script setup lang="ts">
useMeta('Kadın koleksiyonu')
const ui = useUiStore()
const reference = useReference()
const packed = useRuntimeConfig().public.reference === 'local'
const cover = ['/yerel/desktopnewinsra.jpg', '/yerel/01_desktop.jpg']
ui.gender = 'kadin'
const { data, status, refresh } = await useListing({ gender: 'kadin', limit: '12' })
</script>
<template>
  <section class="collection">
    <ContentState
      :busy="status === 'pending'"
      :failed="status === 'error'"
      :empty="!data?.items.length"
      @retry="refresh()"
      ><NuxtLink to="/kategori/yeni?gender=kadin" class="editorial"
        ><div v-if="reference" class="collection-art">
          <img :src="cover[0]" width="2560" height="424" alt="Kadın koleksiyonu" />
          <img :src="cover[1]" width="4000" height="2951" alt="" fetchpriority="high" />
        </div>
        <template v-else
          ><span>GIRLS COLLECTION</span>
          <h1>NEW IN</h1>
          <div class="lookbook">
            <PbImage
              v-for="item in data?.items"
              :key="item.id"
              :src="item.images[0]"
              :alt="item.name"
            />
          </div>
        </template>
        <div class="enter">Yeni ürünler</div></NuxtLink
      >
      <div v-if="!packed" class="collection-links">
        <NuxtLink to="/kategori/jean?gender=kadin">JEAN</NuxtLink
        ><NuxtLink to="/kampanya/party?gender=kadin">PARTY</NuxtLink
        ><NuxtLink to="/kampanya/indirim?gender=kadin">PROMOTIONS</NuxtLink>
      </div></ContentState
    >
    <CollectionStories v-if="packed" gender="kadin" />
    <NewsletterBox v-else />
  </section>
</template>
