<script setup lang="ts">
const value = defineModel<string>({ required: true })
defineProps<{ focus?: boolean; reading?: boolean }>()
const emit = defineEmits<{ search: []; photo: [file: File] }>()
const picker = ref<HTMLInputElement>()
function selectPhoto() {
  const input = picker.value
  const file = input?.files?.[0]
  if (input) input.value = ''
  if (file) emit('photo', file)
}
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
    <button
      v-else
      type="button"
      class="photo-query"
      aria-label="Görselle ara"
      title="Fotoğraftaki renge göre ara"
      :disabled="reading"
      @click="picker?.click()"
    >
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width=".8">
        <path d="M2.5 4.1h15v11.8h-15zM4 15.5l6.1-6 6 6"/>
        <circle cx="6.5" cy="7.5" r=".6" stroke="none" fill="currentColor"/>
      </svg>
    </button>
    <input ref="picker" type="file" hidden accept="image/png,image/jpeg,image/webp" @change="selectPhoto" />
  </form>
</template>
