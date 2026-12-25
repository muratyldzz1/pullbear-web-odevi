<script setup lang="ts">
defineOptions({ inheritAttrs: true })
</script>
<template>
  <div>
    <StoreHeader simple />
    <main id="content" class="narrow"><slot /></main>
  </div>
</template>
