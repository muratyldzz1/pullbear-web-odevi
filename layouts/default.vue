<script setup lang="ts">
defineOptions({ inheritAttrs: true })
</script>
<template>
  <div>
    <StoreHeader />
    <main id="content"><slot /></main>
    <StoreFooter />
  </div>
</template>
