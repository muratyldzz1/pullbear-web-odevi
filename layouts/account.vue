<script setup lang="ts">
defineOptions({ inheritAttrs: true })
</script>
<template>
  <div>
    <StoreHeader />
    <main id="content" class="account wrap">
      <AccountNav />
      <section><slot /></section>
    </main>
    <StoreFooter />
  </div>
</template>
