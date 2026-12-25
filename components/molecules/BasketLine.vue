<script setup lang="ts">
import type { CartItem } from '~/types'
defineProps<{ line: CartItem; fixed?: boolean; editing?: boolean }>()
defineEmits<{ change: [n: number]; move: [] }>()
</script>
<template>
  <article class="basket-line">
    <NuxtLink class="thumb" :to="'/urun/' + line.product.id"
      ><PbImage :src="line.product.images[0]" :alt="line.product.name"
    /></NuxtLink>
    <div class="flex1">
      <div class="between">
        <NuxtLink :to="'/urun/' + line.product.id">{{ line.product.name }}</NuxtLink><button
          v-if="!fixed"
          aria-label="Ürünü kaldır"
          @click="$emit('change', 0)"
        >
          <PbIcon name="X" />
        </button>
      </div>
      <p class="muted">{{ line.product.color }} / {{ line.size }}</p>
      <div class="between">
        <QuantityPicker v-if="!fixed" :qty="line.qty" @change="$emit('change', $event)" /><span v-else
          >{{ line.qty }} adet</span
        ><PbPrice :price="line.qty * line.product.price" />
      </div>
      <button v-if="editing" class="under" @click="$emit('move')">İstek listesine taşı</button>
    </div>
  </article>
</template>
