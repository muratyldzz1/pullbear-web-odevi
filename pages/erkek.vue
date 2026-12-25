<script setup lang="ts">
useMeta('Erkek koleksiyonu')
const ui = useUiStore()
ui.gender = 'erkek'
const { data, status, refresh } = await useListing({ gender: 'erkek', limit: '12' })
</script>
<template>
  <section class="collection">
    <ContentState
      :busy="status === 'pending'"
      :failed="status === 'error'"
      :empty="!data?.items.length"
      @retry="refresh()"
      ><NuxtLink to="/kategori/yeni?gender=erkek" class="editorial"
        ><span>BOYS COLLECTION</span>
        <h1>NEW IN</h1>
        <div class="lookbook">
          <PbImage v-for="item in data?.items" :key="item.id" :src="item.images[0]" :alt="item.name" />
        </div>
        <div class="enter">Yeni Ürünler <PbIcon name="ArrowUpRight" /></div
      ></NuxtLink>
      <div class="collection-links">
        <NuxtLink to="/kategori/jean?gender=erkek">JEAN</NuxtLink
        ><NuxtLink to="/kampanya/party?gender=erkek">PARTY</NuxtLink
        ><NuxtLink to="/kampanya/indirim?gender=erkek">PROMOTIONS</NuxtLink>
      </div></ContentState
    >
  </section>
</template>
