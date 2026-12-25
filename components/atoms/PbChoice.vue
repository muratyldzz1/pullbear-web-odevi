<script setup lang="ts">
defineProps<{ selected?: boolean }>()
</script>
<template>
  <button type="button" class="choice" :aria-pressed="!!selected"><slot /></button>
</template>
