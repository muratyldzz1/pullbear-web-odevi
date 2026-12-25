<script setup lang="ts">
defineProps<{ title: string }>()
defineEmits<{ close: [] }>()
</script>
<template>
  <div class="panel-title">
    <b>{{ title }}</b
    ><button class="icon" aria-label="Kapat" @click="$emit('close')">
      <PbIcon name="X" :size="20" />
    </button>
  </div>
</template>
