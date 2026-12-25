<script setup lang="ts">
defineProps<{ to: string }>()
</script>
<template>
  <NuxtLink :to="to" class="under"><slot /></NuxtLink>
</template>
