<script setup lang="ts">
const props = defineProps<{ active: boolean }>()
const mounted = ref(false)
onMounted(() => {
  mounted.value = true
})
const selected = computed(() => mounted.value && props.active)
</script>
<template>
  <button
    class="icon"
    :aria-pressed="selected"
    :aria-label="selected ? 'İstek listesinden çıkar' : 'İstek listesine ekle'"
  >
    <PbIcon name="Heart" :size="14" :filled="selected" />
  </button>
</template>
