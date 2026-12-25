<script setup lang="ts">
defineProps<{ src: string; alt: string }>()
</script>
<template>
  <img
    :src="src"
    :alt="alt"
    :class="{ pack: src.startsWith('/img/p'), detail: src.endsWith('#detay') }"
    decoding="async"
  />
</template>
