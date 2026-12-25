<script setup lang="ts">
defineProps<{ bag?: boolean }>()
</script>
<template>
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    stroke-width=".95"
  >
    <path v-if="bag" d="M4 9h16v11H4zM8 11V7a4 4 0 0 1 8 0v4" />
    <g v-else>
      <rect x="4" y="14" width="16" height="6" />
      <circle cx="12" cy="7" r="3.1" />
    </g>
  </svg>
</template>
