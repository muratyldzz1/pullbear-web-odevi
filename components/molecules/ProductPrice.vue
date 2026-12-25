<script setup lang="ts">
defineProps<{ price: number; before?: number }>()
</script>
<template>
  <span class="price-line"
    ><s v-if="before"><PbPrice :price="before" /></s
    ><PbPrice :class="{ sale: before }" :price="price" /><PbBadge v-if="before"
      >-%{{ Math.round(100 - (price / before) * 100) }}</PbBadge
    ></span
  >
</template>
