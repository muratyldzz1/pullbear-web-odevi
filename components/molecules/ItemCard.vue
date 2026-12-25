<script setup lang="ts">
import type { Product } from '~/types'
const props = defineProps<{ item: Product; active: boolean; eager?: boolean }>()
const emit = defineEmits<{ toggle: []; preview: []; add: [size: string] }>()
const availableSize = computed(() =>
  !props.item.reference && props.item.brand === 'stwd' && props.item.sizes.length > 1 ? props.item.sizes[0] : '',
)
const activeSize = ref(false)
function select(s: string) {
  activeSize.value = false
  emit('add', s)
}
function toggleSize() {
  if (props.item.sizes.length === 1) select(props.item.sizes[0])
  else activeSize.value = !activeSize.value
}
</script>
<template>
  <article
    class="card"
    @keydown.esc="activeSize = false"
    @mouseleave="activeSize = false"
    @focusout="
      !($event.currentTarget as HTMLElement).contains($event.relatedTarget as Node) &&
      (activeSize = false)
    "
  >
    <NuxtLink class="card-img" :to="'/urun/' + item.id"
      ><PbImage
        v-for="(src, i) in item.images"
        :key="src"
        :src="src"
        :alt="i ? '' : item.name + ' · ' + item.color"
        :loading="eager && !i ? 'eager' : 'lazy'"
      /><span v-if="item.styling" class="style-note">Stil önerisi</span></NuxtLink
    >
    <div class="card-sizes" v-if="activeSize">
      <div class="between">
        <button class="under" @click="$emit('preview')">Hızlı önizle</button
        ><button aria-label="Kapat" @click="activeSize = false"><PbIcon name="X" /></button>
      </div>
      <div class="options">
        <button v-for="s in item.sizes" :key="s" @click="select(s)">{{ s }}</button>
      </div>
    </div>
    <div class="card-text">
      <div class="row">
        <span class="size-line truncate" v-if="availableSize">{{ availableSize }} BEDENİ MEVCUT</span>
        <NuxtLink v-else class="truncate" :to="'/urun/' + item.id">{{
          item.name
        }}</NuxtLink><FavoriteButton :active="active" @click="$emit('toggle')" /><button
          class="icon"
          aria-label="Ekle"
          :aria-expanded="activeSize"
          @click="toggleSize"
        >
          <PbIcon name="Plus" :size="15" />
        </button>
      </div>
      <NuxtLink v-if="availableSize" class="item-name" :to="'/urun/' + item.id">{{
        item.name
      }}</NuxtLink>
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
