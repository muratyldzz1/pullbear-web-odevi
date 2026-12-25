<script setup lang="ts">
const route = useRoute()
const steps = [
  ['adres', 'Adres'],
  ['kargo', 'Kargo'],
  ['odeme', 'Ödeme'],
]
const current = computed(() => steps.findIndex((s) => route.path.endsWith('/' + s[0])))
</script>
<template>
  <nav class="steps">
    <template v-for="([key, title], i) in steps" :key="key"
      ><NuxtLink v-if="i < current" :to="'/odeme/' + key">{{ i + 1 }}. {{ title }}</NuxtLink
      ><span v-else :class="{ bold: i === current }">{{ i + 1 }}. {{ title }}</span></template
    >
  </nav>
</template>
