<script setup lang="ts">
const route = useRoute()
defineOptions({ inheritAttrs: true })
</script>
<template>
  <div>
    <StoreHeader />
    <main id="content"><slot /></main>
    <StoreFooter /><ClientOnly
      ><MarketPrompt v-if="!['/sepet', '/favoriler'].includes(route.path)"
    /></ClientOnly>
  </div>
</template>
