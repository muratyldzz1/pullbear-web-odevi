<script setup lang="ts">
defineOptions({ inheritAttrs: true })
</script>
<template>
  <div>
    <StoreHeader simple /><CheckoutSteps />
    <main id="content" class="checkout wrap">
      <section><slot /></section>
      <CheckoutSummary />
    </main>
  </div>
</template>
