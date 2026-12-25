<script setup lang="ts">
defineProps<{ active: boolean }>()
</script>
<template>
  <button
    class="icon"
    :aria-pressed="active"
    :aria-label="active ? 'İstek listesinden çıkar' : 'İstek listesine ekle'"
  >
    <PbIcon name="Heart" :size="14" :filled="active" />
  </button>
</template>
