<script setup lang="ts">
import type { Product } from '~/types'
defineProps<{ item: Product; active: boolean; eager?: boolean }>()
defineEmits<{ toggle: []; preview: [] }>()
</script>
<template>
  <article class="card">
    <NuxtLink class="card-img" :to="'/urun/' + item.id"
      ><PbImage
        v-for="(src, i) in item.images"
        :key="src"
        :src="src"
        :alt="i ? '' : item.name + ' · ' + item.color"
        :loading="eager && !i ? 'eager' : 'lazy'"
    /></NuxtLink>
    <div class="card-text">
      <div class="row">
        <NuxtLink class="truncate" :to="'/urun/' + item.id">{{ item.name }}</NuxtLink><FavoriteButton
          :active="active"
          @click="$emit('toggle')"
        /><button class="icon" aria-label="Hızlı önizle" @click="$emit('preview')">
          <PbIcon name="Plus" :size="15" />
        </button>
      </div>
      <ProductPrice :price="item.price" :before="item.before" />
      <NuxtLink
        v-if="item.alternate"
        class="swatches"
        :to="'/urun/' + item.alternate.id"
        :aria-label="item.alternate.color + ' rengini incele'"
      >
        <i :style="{ backgroundColor: item.alternate.swatch }" />+1
      </NuxtLink>
    </div>
  </article>
</template>
