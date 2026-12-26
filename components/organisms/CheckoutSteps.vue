<script setup lang="ts">
const route = useRoute()
const steps = ['/sepet', '/odeme/adres', '/odeme/kargo', '/odeme/odeme']
const current = computed(() => Math.max(1, steps.indexOf(route.path)))
</script>
<template>
  <nav aria-label="Sipariş adımları" class="order-nav">
    <NuxtLink :to="steps[current - 1]" aria-label="Geri dön"
      ><PbIcon name="ArrowLeft" :size="21"
    /></NuxtLink>
    <NuxtLink to="/" aria-label="Ana sayfa"
      ><PbMark
    /></NuxtLink>
    <span class="muted">{{ current }} / 3</span>
  </nav>
</template>
<style scoped>
.order-nav {
  height: 86px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
}
.order-nav a {
  width: fit-content;
  display: flex;
}
.order-nav :deep(.mark) {
  width: 114px;
  height: 20px;
}
.order-nav span {
  justify-self: end;
  font-size: 11px;
}
@media (max-width: 650px) {
  .order-nav {
    height: 65px;
  }
}
</style>
