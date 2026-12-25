<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const missing = props.error.statusCode === 404
useSeoMeta({ title: missing ? 'Sayfa bulunamadı' : 'Bir hata oluştu', robots: 'noindex' })
</script>
<template>
  <main class="narrow center">
    <PbTitle>{{ error.statusCode }}</PbTitle>
    <h2>{{ missing ? 'Aradığın sayfayı bulamadık.' : 'İşlem tamamlanamadı.' }}</h2>
    <p>
      {{
        missing
          ? 'Bağlantıyı kontrol edebilir veya koleksiyona dönebilirsin.'
          : 'Biraz sonra tekrar dene.'
      }}
    </p>
    <PbButton @click="clearError({ redirect: '/' })">Ana sayfaya dön</PbButton>
  </main>
</template>
