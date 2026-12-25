<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart'] })
useMeta('Teslimat adresi')
const { address } = useCheckout()
</script>
<template>
  <section>
    <PbTitle>Teslimat adresi</PbTitle><AddressBook checkout /><PbButton
      :disabled="!address"
      @click="navigateTo('/odeme/kargo')"
      >Kargoya devam et</PbButton
    >
  </section>
</template>
