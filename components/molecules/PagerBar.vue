<script setup lang="ts">
defineProps<{ page: number; pages: number }>()
defineEmits<{ change: [p: number] }>()
</script>
<template>
  <nav v-if="pages > 1" aria-label="Sayfalar" class="pagination">
    <button aria-label="Önceki sayfa" :disabled="page === 1" @click="$emit('change', page - 1)">
      <PbIcon name="ChevronLeft" /></button
    ><PbChoice v-for="n in pages" :key="n" :selected="n === page" @click="$emit('change', n)">{{
      n
    }}</PbChoice
    ><button aria-label="Sonraki sayfa" :disabled="page === pages" @click="$emit('change', page + 1)">
      <PbIcon name="ChevronRight" />
    </button>
  </nav>
</template>
