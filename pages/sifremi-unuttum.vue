<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useMeta('Şifremi unuttum')
</script>
<template>
  <section><PbTitle>Şifremi unuttum</PbTitle><AuthForm mode="reset" /></section>
</template>
