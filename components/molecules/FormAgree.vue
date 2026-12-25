<script setup lang="ts">
const value = defineModel<boolean>({ required: true })
</script>
<template>
  <label class="agree"
    ><PbCheckbox v-model="value" /><PbLabel><slot /></PbLabel
  ></label>
</template>
