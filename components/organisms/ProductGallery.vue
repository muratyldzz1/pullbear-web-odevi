<script setup lang="ts">
import type { Product } from '~/types'
const props = defineProps<{ item: Product; quick?: boolean }>()
const index = ref(0),
  strip = ref<HTMLElement>(),
  zoom = ref<HTMLDialogElement>()
const count = computed(() => props.item.images.length)
function info(i: number) {
  return props.item.styling && i === 1 ? 'Stil önerisi' : props.item.name
}
const label = computed(
  () =>
    (props.item.styling && index.value === 1 ? 'Stil önerisi · ' : '') +
    (index.value + 1) +
    ' / ' +
    count.value,
)
const url = computed(() => props.item.images[index.value])
function align() {
  const el = strip.value
  if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = index.value * el.clientWidth
}
onMounted(() => window.addEventListener('resize', align))
onBeforeUnmount(() => window.removeEventListener('resize', align))
function sync() {
  const el = strip.value
  if (el && el.clientWidth && el.scrollWidth > el.clientWidth)
    index.value = Math.min(count.value - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth)))
}
function choose(i: number) {
  index.value = (i + count.value) % count.value
  if (zoom.value?.open) zoom.value.scrollTop = 0
  else align()
}
function enlarge(i: number) {
  index.value = i
  zoom.value?.showModal()
  if (zoom.value) zoom.value.scrollTop = 0
}
</script>
<template>
  <div
    class="photos"
    role="group"
    :aria-label="item.name + ' fotoğrafları'"
    @keydown.left.prevent="choose(index - 1)"
    @keydown.right.prevent="choose(index + 1)"
  >
    <NuxtLink v-if="quick" :to="'/urun/' + item.id" class="quick-image"
      ><PbImage :src="url" :alt="info(index)"
    /></NuxtLink>
    <template v-else>
      <div class="filmstrip">
        <button
          v-for="(src, i) in item.images"
          :key="src"
          :aria-label="'Görsel ' + (i + 1)"
          :aria-pressed="index === i"
          @click="choose(i)"
          @mouseenter="choose(i)"
        >
          <PbImage :src="src" alt="" />
        </button>
      </div>
      <div ref="strip" class="gallery" @scroll.passive="sync">
        <button
          v-for="(src, i) in item.images"
          :key="src"
          :class="{ current: index === i }"
          :aria-label="'Fotoğrafı büyüt ' + (i + 1)"
          @click="enlarge(i)"
        >
          <PbImage
            :src="src"
            :alt="info(i) + ' · ' + (i + 1)"
            :fetchpriority="i === 0 ? 'high' : 'auto'"
          />
          <span v-if="item.styling && i === 1" class="style-note">Stil önerisi</span>
        </button>
      </div>
      <div v-if="count > 1" class="photo-tabs">
        <button
          v-for="(_, i) in item.images"
          :key="i"
          :aria-label="i + 1 + '. fotoğrafı göster'"
          :aria-pressed="index === i"
          @click="choose(i)"
        >
          <span />
        </button>
      </div>
    </template>
    <component
      :is="quick ? 'div' : 'dialog'"
      ref="zoom"
      :class="quick ? 'mini-controls' : 'zoom'"
      :aria-label="quick ? 'Fotoğraf seçimi' : item.name"
      @close="align"
    >
      <template v-if="!quick">
        <button class="photo-close" aria-label="Büyütmeyi kapat" @click="zoom?.close()">
          <PbIcon name="X" :size="26" />
        </button>
        <PbImage :src="url" :alt="info(index)" loading="lazy" @click="zoom?.close()" />
      </template>
      <template v-if="count > 1">
        <button class="prev" aria-label="Önceki fotoğraf" @click="choose(index - 1)">
          <PbIcon name="ChevronLeft" :size="22" />
        </button>
        <span class="counter" aria-live="polite">{{ label }}</span>
        <button class="next" aria-label="Sonraki fotoğraf" @click="choose(index + 1)">
          <PbIcon name="ChevronRight" :size="22" />
        </button>
      </template>
    </component>
  </div>
</template>
<style scoped>
.photos {
  position: relative;
  min-width: 0;
}
.gallery button {
  position: relative;
}
.gallery {
  scrollbar-width: none;
}
.gallery button:only-child {
  grid-column: 1/-1;
  width: min(100%, 62vh);
  justify-self: center;
}
.photo-tabs {
  display: none;
}
.mini-controls button,
.zoom button,
.counter {
  position: absolute;
  z-index: 1;
  display: grid;
  place-items: center;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  background: #fff;
  color: #111;
  border-radius: 50%;
}
.zoom button,
.zoom .counter {
  position: fixed;
}
.prev {
  left: 12px;
}
.next,
.photo-close {
  right: 12px;
}
.zoom .photo-close {
  top: 12px;
  transform: none;
}
.counter {
  font-size: 12px;
  top: auto;
  bottom: 14px;
  left: 50%;
  transform: translateX(-50%);
  height: 25px;
  min-width: 52px;
  padding: 0 12px;
  white-space: nowrap;
  border-radius: 14px;
}
@media (max-width: 740px) {
  .photo-tabs {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
  }
  .photo-tabs button {
    width: 38px;
    height: 40px;
    padding: 1px;
  }
  .photo-tabs span {
    display: block;
    height: 3px;
    background: #fff;
    box-shadow: 0 0 2px #0002;
  }
  .photo-tabs [aria-pressed='true'] span {
    background: #111;
  }
}
</style>
