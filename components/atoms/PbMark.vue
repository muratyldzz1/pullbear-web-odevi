<script setup lang="ts">
defineProps<{ photo?: string }>()
</script>
<template>
  <img v-if="photo" class="mark" :src="photo" alt="PULL&BEAR" /><strong v-else class="wordmark"
    >PULL&amp;BEAR</strong
  >
</template>
