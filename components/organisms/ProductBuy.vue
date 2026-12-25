<script setup lang="ts">
import type { Product } from '~/types'
const props = defineProps<{ item: Product; quick?: boolean }>()
const ui = useUiStore(),
  fav = useFavoritesStore(),
  cart = useCartStore(),
  catalog = useCatalogStore()
const size = defineModel<string>({ default: '' }),
  failed = ref(false),
  opened = ref(false)
const trigger = ref<HTMLButtonElement>()
const group = computed(() => catalog.data?.categories.find((c) => c.slug === props.item.category)?.name)
const tag = computed(() => catalog.data?.campaigns.find((c) => c.slug === props.item.collection)?.name)
const colors: Record<string, string> = {
  'Orta mavi': '#8b9ca5',
  'Orta gri': '#696d71',
  Gümüş: '#bbb',
  Kahverengi: '#51332b',
  Siyah: '#111',
  Pembe: '#e8b4b8',
  Bordo: '#662531',
  Gri: '#969392',
  Ekru: '#f3efe2',
  Beyaz: '#fff',
  Kırmızı: '#b72620',
  Lacivert: '#152137',
  Haki: '#797958',
  Mavi: '#7898b7',
  Bej: '#dfcfb1',
  Yeşil: '#395c43',
  Altın: '#c6a469',
}
onMounted(() => {
  if (props.item.sizes.length === 1) size.value = props.item.sizes[0]
})
function add() {
  failed.value = !size.value
  if (failed.value) {
    opened.value = true
    trigger.value?.focus()
  } else cart.add(props.item, size.value)
}
function select(s: string) {
  size.value = s
  opened.value = false
  trigger.value?.focus()
}
function style() {
  document.getElementById('stil')?.scrollIntoView({ behavior: 'smooth' })
}
</script>
<template>
  <div class="buy">
    <div class="between">
      <h1>{{ item.name }}</h1>
      <FavoriteButton class="buy-heart" :active="fav.has(item)" @click="fav.toggle(item)" />
    </div>
    <ProductPrice :price="item.price" :before="item.before" />
    <template v-if="!quick">
      <p v-if="item.description">{{ item.description }}</p>
      <p v-else>{{ item.fabric }} · {{ item.color }}. {{ item.name }}.</p>
      <p v-if="item.model">Model: {{ item.model }}</p>
      <div v-if="item.tags?.length" class="item-tags">
        <NuxtLink v-for="label in item.tags" :key="label" :to="'/kategori/' + item.category + '?gender=' + item.gender">{{ label }}</NuxtLink>
      </div>
      <div v-else class="item-tags">
        <NuxtLink v-if="group" :to="'/kategori/' + item.category">{{ group }}</NuxtLink><NuxtLink
          v-if="tag"
          :to="'/kampanya/' + item.collection"
          >{{ tag }}</NuxtLink
        ><NuxtLink :to="'/marka/' + item.brand">{{
          catalog.data?.brands.find((b) => b.slug === item.brand)?.name
        }}</NuxtLink>
      </div>
      <div class="color-row row">
        <i :title="item.color" :style="{ backgroundColor: colors[item.color] || '#999' }" /><NuxtLink
          v-if="item.alternate"
          :to="'/urun/' + item.alternate.id"
          :aria-label="item.alternate.color + ' rengini incele'"
          :title="item.alternate.color"
          ><i :style="{ backgroundColor: colors[item.alternate.color] || item.alternate.swatch }"
        /></NuxtLink>
      </div>
      <button class="under measure" @click="ui.detail('sizes', item, size)">Ölçüleri görüntüle</button>
      <div
        class="size-popup"
        @keydown.esc.stop="opened = false"
        @focusout="
          !($event.currentTarget as HTMLElement).contains($event.relatedTarget as Node) &&
          (opened = false)
        "
      >
        <button
          class="size-trigger between"
          ref="trigger"
          :aria-expanded="opened"
          @click="opened = !opened"
        >
          {{ size ? 'Beden · ' + size : 'Bir beden seç' }}<PbIcon name="ChevronDown" />
        </button>
        <div v-if="opened" class="size-list">
          <button v-for="s in item.sizes" :key="s" @click="select(s)" :aria-pressed="s === size">
            {{ s }}
          </button>
        </div>
      </div>
    </template>
    <SizePicker v-else v-model="size" :sizes="item.sizes" />
    <PbError v-if="failed && !size" message="Lütfen bir beden seç." />
    <div class="buy-buttons row">
      <PbButton outline v-if="!quick && !item.reference" @click="style">Stil</PbButton
      ><PbButton @click="add">{{ quick ? 'Sepete ekle' : 'Ekle' }}</PbButton
      ><FavoriteButton
        v-if="!quick"
        class="mobile-fav"
        :active="fav.has(item)"
        @click="fav.toggle(item)"
      />
    </div>
  </div>
</template>
