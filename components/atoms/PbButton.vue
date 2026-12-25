<script setup lang="ts">
defineProps<{ outline?: boolean }>()
</script>
<template>
  <button class="btn" :class="{ outline }"><slot /></button>
</template>
