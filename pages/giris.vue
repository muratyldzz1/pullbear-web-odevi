<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useMeta('Oturum aç veya kaydol')
</script>
<template>
  <section><PbTitle>Oturum aç veya kaydol</PbTitle><AuthForm mode="login" /></section>
</template>
