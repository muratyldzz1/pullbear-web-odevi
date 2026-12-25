<script setup lang="ts">
defineProps<{ qty: number }>()
defineEmits<{ change: [n: number] }>()
</script>
<template>
  <div class="qty">
    <button :disabled="qty === 1" aria-label="Azalt" @click="$emit('change', qty - 1)">
      <PbIcon name="Minus" /></button
    ><PbLabel>{{ qty }}</PbLabel
    ><button :disabled="qty === 9" aria-label="Artır" @click="$emit('change', qty + 1)">
      <PbIcon name="Plus" />
    </button>
  </div>
</template>
