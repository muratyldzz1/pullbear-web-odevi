<script setup lang="ts">
defineProps<{ stars: number }>()
</script>
<template>
  <span :aria-label="stars + ' / 5'" class="stars"
    >{{ '★'.repeat(stars) }}{{ '☆'.repeat(5 - stars) }}</span
  >
</template>
