<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart'] })
useMeta('Ödeme')
</script>
<template>
  <div><PbTitle>Ödeme</PbTitle><PaymentForm /></div>
</template>
