<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useMeta('Adreslerim')
</script>
<template>
  <section>
    <PbTitle>Adreslerim</PbTitle>
    <p class="muted">Teslimat için yalnızca örnek bilgiler kullan.</p>
    <AddressBook />
  </section>
</template>
