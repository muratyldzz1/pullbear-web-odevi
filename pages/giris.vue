<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useMeta('Hesabına gir')
</script>
<template>
  <section><PbTitle>Hesabına gir</PbTitle><AuthForm mode="login" /></section>
</template>
