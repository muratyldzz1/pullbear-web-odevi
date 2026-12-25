<script setup lang="ts">
defineProps<{ busy?: boolean; failed?: boolean; empty?: boolean; message?: string }>()
defineEmits<{ retry: [] }>()
</script>
<template>
  <div v-if="busy || failed || empty" class="state">
    <PbSpinner v-if="busy" /><template v-else-if="failed"
      ><PbError message="İçerik yüklenemedi." /><button class="under" @click="$emit('retry')">
        Tekrar dene
      </button></template
    ><template v-else
      ><p>{{ message || 'Ürün bulunamadı.' }}</p>
      <PbLink to="/kategori/yeni">Yeni ürünler</PbLink></template
    >
  </div>
  <slot v-else />
</template>
