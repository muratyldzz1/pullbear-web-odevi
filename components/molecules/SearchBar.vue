<script setup lang="ts">
const value = defineModel<string>({ required: true })
defineEmits<{ search: [] }>()
</script>
<template>
  <form class="searchbar" @submit.prevent="$emit('search')">
    <PbIcon name="Search" :size="22" /><PbInput
      v-model="value"
      autofocus
      placeholder="Ne arıyorsun?"
      type="search"
      maxlength="90"
      aria-label="Ara"
    /><button aria-label="Aramayı başlat"><PbIcon name="ChevronRight" /></button>
  </form>
</template>
