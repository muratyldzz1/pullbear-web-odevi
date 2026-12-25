<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useMeta('Hesap oluştur')
</script>
<template>
  <section><PbTitle>Hesap oluştur</PbTitle><AuthForm mode="register" /></section>
</template>
