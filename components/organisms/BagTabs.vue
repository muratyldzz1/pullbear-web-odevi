<script setup lang="ts">
import type { ProductPage } from '~/types'
const ui = useUiStore(),
  cart = useCartStore(),
  fav = useFavoritesStore(),
  tab = ref(0),
  editing = ref(false)
const { data, status, refresh } = useFetch<ProductPage>('/products', {
  baseURL: useRuntimeConfig().public.apiBase,
  query: { gender: ui.gender, limit: 6 },
  server: false,
})
const empty = computed(() => (tab.value ? !fav.items.length : !cart.items.length))
</script>
<template>
  <div class="bag-tabs">
    <nav class="row sticky-bag">
      <button
        v-for="(label, i) in ['Sepet', 'İstek listesi']"
        :key="label"
        :aria-pressed="i === tab"
        @click="tab = i"
      >
        {{ label }}
      </button>
      <button
        v-if="!tab"
        class="edit-bag"
        :disabled="empty"
        aria-label="Sepeti düzenle"
        :aria-pressed="editing"
        @click="editing = !editing"
      >
        <PbIcon :name="editing ? 'Check' : 'Pencil'" :size="17" />
      </button>
      <button aria-label="Kapat" @click="ui.open('')"><PbIcon name="X" :size="19" /></button>
    </nav>
    <section v-if="empty" class="empty-bag">
      <b>{{ tab ? 'İstek listen boş' : 'Sepetin boş' }}</b>
      <p>
        {{
          tab
            ? 'Beğendiğin ürünleri kalp simgesine dokunarak kaydet.'
            : 'Beğeneceğin parçaları aşağıda keşfet.'
        }}
      </p>
    </section>
    <section v-else-if="tab">
      <div v-for="p in fav.items" :key="p.id" class="suggest-line">
        <NuxtLink :to="'/urun/' + p.id"><PbImage :src="p.images[0]" :alt="p.name" /></NuxtLink
        ><span
          >{{ p.name }}<br /><PbPrice :price="p.price" /><br /><button
            class="under"
            @click="ui.preview(p)"
          >
            Beden seç
          </button></span
        ><FavoriteButton active @click="fav.toggle(p)" />
      </div>
      <NuxtLink class="btn" to="/favoriler">İstek listesini aç</NuxtLink>
    </section>
    <template v-else
      ><div v-if="editing" class="hint">
        Ürünü istek listene taşı veya sepetten çıkar.
        <button class="under" @click="editing = false">Bitti</button>
      </div>
      <BasketPanel :editing="editing"
    /></template>
    <section class="bag-picks">
      <b>Sana özel önerimiz</b
      ><ContentState
        :busy="status === 'pending'"
        :failed="status === 'error'"
        :empty="!data?.items.length"
        @retry="refresh()"
        ><div class="bag-row">
          <NuxtLink v-for="p in data?.items" :key="p.id" :to="'/urun/' + p.id"
            ><PbImage :src="p.images[0]" :alt="p.name" />{{ p.name }}<br /><PbPrice :price="p.price"
          /></NuxtLink></div
      ></ContentState>
    </section>
  </div>
</template>
