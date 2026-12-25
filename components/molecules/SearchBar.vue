<script setup lang="ts">
const value = defineModel<string>({ required: true })
defineProps<{ focus?: boolean }>()
defineEmits<{ search: [] }>()
const form = ref<HTMLFormElement>()
function clear() {
  value.value = ''
  form.value?.querySelector('input')?.focus()
}
</script>
<template>
  <form ref="form" class="searchbar" role="search" @submit.prevent="$emit('search')">
    <button aria-label="Aramayı başlat"><PbIcon name="Search" :size="22" /></button>
    <PbInput
      v-model="value"
      :autofocus="focus"
      placeholder="Ne arıyorsun?"
      type="search"
      maxlength="90"
      autocomplete="off"
      enterkeyhint="search"
      aria-label="Ara"
    />
    <button v-if="value" type="button" class="clear-query" aria-label="Temizle" @click="clear">
      <PbIcon name="X" :size="13" />
    </button>
  </form>
</template>
