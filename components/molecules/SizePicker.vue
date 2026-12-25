<script setup lang="ts">
defineProps<{ sizes: string[] }>()
const size = defineModel<string>({ required: true })
</script>
<template>
  <div class="options">
    <PbChoice v-for="s in sizes" :key="s" :selected="size === s" @click="size = s">{{ s }}</PbChoice>
  </div>
</template>
