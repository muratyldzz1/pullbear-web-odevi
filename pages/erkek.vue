<script setup lang="ts">
useMeta('Erkek koleksiyonu')
const ui = useUiStore()
const reference = useReference()
const packed = useRuntimeConfig().public.reference === 'local'
const cover = ['/yerel/headercrodesktop.jpg', '/yerel/DESKTOPNEW.jpg']
ui.gender = 'erkek'
const { data, status, refresh } = await useListing({ gender: 'erkek', limit: '12' })
</script>
<template>
  <section class="collection mens">
    <ContentState
      :busy="status === 'pending'"
      :failed="status === 'error'"
      :empty="!data?.items.length"
      @retry="refresh()"
      ><NuxtLink to="/kategori/yeni?gender=erkek" class="editorial"
        ><div v-if="reference" class="collection-art">
          <img :src="cover[0]" width="2560" height="339" alt="Erkek koleksiyonu" />
          <img :src="cover[1]" width="4000" height="2669" alt="" fetchpriority="high" />
        </div>
        <template v-else
          ><span>BOYS COLLECTION</span>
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
        <NuxtLink to="/kategori/jean?gender=erkek">JEAN</NuxtLink
        ><NuxtLink to="/kampanya/party?gender=erkek">PARTY</NuxtLink
        ><NuxtLink to="/kampanya/indirim?gender=erkek">PROMOTIONS</NuxtLink>
      </div></ContentState
    >
    <CollectionStories v-if="packed" gender="erkek" />
    <NewsletterBox v-else />
  </section>
</template>
