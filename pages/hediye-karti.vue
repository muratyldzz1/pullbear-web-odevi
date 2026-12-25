<script setup lang="ts">
useMeta('Hediye kartı', 'Dijital kartın için bir tutar seç ve önizle.')
const amount = ref(1000)
</script>
<template>
  <article class="info narrow">
    <PbTitle>Hediye kartı</PbTitle>
    <p>Dijital kartın için bir tutar seç ve önizle.</p>
    <p>Bu kart örnektir, satın alınamaz veya harcanamaz.</p>
    <div class="gift">PULL&amp;BEAR <PbPrice :price="amount" /></div>
    <div class="options">
      <PbChoice
        v-for="n in [500, 1000, 1500, 2000]"
        :key="n"
        :selected="amount === n"
        @click="amount = n"
        >{{ n }} TL</PbChoice
      >
    </div>
  </article>
</template>
