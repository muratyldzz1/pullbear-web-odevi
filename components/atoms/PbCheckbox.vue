<script setup lang="ts">
const value = defineModel<boolean>({ required: true })
</script>
<template>
  <input v-model="value" type="checkbox" />
</template>
