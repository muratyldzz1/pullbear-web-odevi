<script setup lang="ts">
defineProps<{ title: string }>()
</script>
<template>
  <details class="fold">
    <summary class="between">
      <PbLabel>{{ title }}</PbLabel
      ><PbIcon name="Plus" />
    </summary>
    <div><slot /></div>
  </details>
</template>
