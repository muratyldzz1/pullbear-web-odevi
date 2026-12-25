<script setup lang="ts">
defineProps<{
  label: string
  type?: string
  error?: string
  placeholder?: string
  autocomplete?: string
}>()
const value = defineModel<string>({ required: true })
</script>
<template>
  <label class="field"
    ><PbLabel>{{ label }}</PbLabel
    ><PbInput
      v-model="value"
      :type="type || 'text'"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :aria-invalid="!!error" /><PbError :message="error"
  /></label>
</template>
