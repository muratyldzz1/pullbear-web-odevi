<script setup lang="ts">
useMeta('Kadın koleksiyonu')
const ui = useUiStore()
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
        ><span>GIRLS COLLECTION</span>
        <h1>NEW IN</h1>
        <div class="lookbook">
          <PbImage v-for="item in data?.items" :key="item.id" :src="item.images[0]" :alt="item.name" />
        </div>
        <div class="enter">Yeni Ürünler <PbIcon name="ArrowUpRight" /></div
      ></NuxtLink>
      <div class="collection-links">
        <NuxtLink to="/kategori/jean?gender=kadin">JEAN</NuxtLink
        ><NuxtLink to="/kampanya/party?gender=kadin">PARTY</NuxtLink
        ><NuxtLink to="/kampanya/indirim?gender=kadin">PROMOTIONS</NuxtLink>
      </div></ContentState
    >
  </section>
</template>
