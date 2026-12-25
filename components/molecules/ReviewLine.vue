<script setup lang="ts">
defineProps<{ name: string; stars: number; body: string }>()
</script>
<template>
  <article>
    <PbRule />
    <div class="between">
      <strong>{{ name }}</strong
      ><PbRating :stars="stars" />
    </div>
    <p>{{ body }}</p>
    <slot />
  </article>
</template>
