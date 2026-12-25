<script setup lang="ts">
const route = useRoute()
defineOptions({ inheritAttrs: true })
</script>
<template>
  <div>
    <StoreHeader />
    <main id="content"><slot /></main>
    <StoreFooter /><ClientOnly
      ><MarketPrompt v-if="route.path === '/' || route.path === '/kadin' || route.path === '/erkek'"
    /></ClientOnly>
  </div>
</template>
