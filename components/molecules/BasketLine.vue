<script setup lang="ts">
import type { CartItem } from '~/types'
defineProps<{ line: CartItem; fixed?: boolean; editing?: boolean; page?: boolean; liked?: boolean }>()
defineEmits<{ change: [n: number]; move: []; favorite: []; resize: [size: string] }>()
const expanded = ref(false)
</script>
<template>
  <article class="basket-line">
    <NuxtLink class="thumb" :to="'/urun/' + line.product.id"
      ><PbImage :src="line.product.images[0]" :alt="line.product.name"
    /></NuxtLink>
    <div class="flex1 line-body">
      <NuxtLink :to="'/urun/' + line.product.id">{{ line.product.name }}</NuxtLink>
      <PbPrice :price="line.qty * line.product.price" />
      <div class="line-meta">
        <span>{{ line.qty }} adet</span><span>{{ line.size }}</span
        ><span>{{ line.product.color }}</span>
      </div>
      <template v-if="!fixed">
        <div class="line-actions">
          <button :aria-pressed="liked" aria-label="İstek listesi" @click="$emit('favorite')">
            <PbIcon name="Heart" :filled="liked" :size="19" />
          </button>
          <button
            aria-label="Ürünü düzenle"
            :aria-expanded="expanded || editing || page"
            @click="expanded = !expanded"
            v-if="!editing && !page"
          >
            <PbIcon name="Pencil" :size="19" />
          </button>
          <button aria-label="Ürünü kaldır" @click="$emit('change', 0)">
            <PbIcon name="Trash2" :size="19" />
          </button>
        </div>
        <template v-if="editing || expanded || page">
          <div class="row edit-qty">
            <QuantityPicker :qty="line.qty" @change="$emit('change', $event)" />
            <select
              :value="line.size"
              aria-label="Beden"
              @change="$emit('resize', ($event.target as HTMLSelectElement).value)"
            >
              <option v-for="s in line.product.sizes" :key="s">{{ s }}</option>
            </select>
          </div>
          <button class="under" @click="$emit('move')">İstek listesine taşı</button>
        </template></template
      >
    </div>
  </article>
</template>
<style scoped>
.line-body {
  display: flex;
  flex-direction: column;
  gap: 7px;
  align-items: start;
  font-size: 13px;
}
.line-meta,
.edit-qty,
.line-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.line-meta span + span {
  border-left: 1px solid var(--line);
  padding-left: 10px;
}
.line-actions {
  margin-top: auto;
  align-self: end;
  gap: 11px;
}
.line-actions button {
  padding: 6px;
}
.edit-qty select {
  border: 1px solid var(--line);
  padding: 6px;
}
.basket-line .thumb {
  width: min(100px, 32%);
}
</style>
