<script setup lang="ts">
defineProps<{ price: number }>()
const format = new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
</script>
<template>
  <span class="price">{{ format.format(price) }} TL</span>
</template>
