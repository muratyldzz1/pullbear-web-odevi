<script setup lang="ts">
defineProps<{ price: number; before?: number }>()
</script>
<template>
  <span class="price-line"
    ><s v-if="before"><PbPrice :price="before" /></s
    ><span v-if="before" class="reduced"
      ><PbBadge>%{{ Math.round(100 - (price / before) * 100) }}</PbBadge
      ><PbPrice :price="price" /></span
    ><PbPrice v-else :price="price"
  /></span>
</template>

<style scoped>
.reduced {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 4px 8px;
  background: #d82614;
  color: #fff;
  font-weight: 600;
}
.reduced .badge {
  padding: 0;
  background: none;
  font-size: inherit;
}
.price-line s {
  flex-basis: 100%;
  color: #222;
}
@media (max-width: 740px) {
  .reduced {
    padding: 3px 5px;
    gap: 6px;
  }
}
</style>
