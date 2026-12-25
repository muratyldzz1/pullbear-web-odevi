<script setup lang="ts">
import type { Product } from '~/types'
const props = defineProps<{ item: Product; selected: string; shipping: boolean }>()
const tab = ref(0),
  size = ref(props.selected || props.item.sizes[0]),
  cart = useCartStore()
const lower = computed(() => ['jean', 'pantolon', 'denim', 'etek'].includes(props.item.category))
const rows = computed(() =>
  measurementRows(props.item.category, props.item.sizes.indexOf(size.value), !!tab.value),
)
</script>
<template>
  <section class="item-panel">
    <div class="tabs">
      <button
        v-for="(name, i) in shipping ? ['Teslimat', 'İade'] : ['Ürün', 'Vücut']"
        :key="i"
        :aria-pressed="i === tab"
        @click="tab = i"
      >
        {{ name }}
      </button>
    </div>
    <template v-if="shipping">
      <div class="suggest-line">
        <PbImage :src="item.images[0]" :alt="item.name" />
        <div>
          <b>{{ item.name }}</b>
          <p><PbPrice :price="item.price" /></p>
          {{ item.color }}
        </div>
      </div>
      <template v-if="!tab"
        ><h3>Mağazadan teslim</h3>
        <p>3–5 iş günü · Ücretsiz</p>
        <h3>Standart teslimat</h3>
        <p>3–5 iş günü · Ücretsiz</p>
        <h3>Hızlı teslimat</h3>
        <p>1–2 iş günü · 99 TL</p>
        <PbLink to="/teslimat">Teslimat bilgileri</PbLink></template
      >
      <template v-else
        ><h3>Mağazada iade</h3>
        <p>Örnek sipariş için iade kaydını hesabından başlatabilirsin.</p>
        <h3>Kargo ile iade</h3>
        <p>İade talebini sipariş ayrıntılarında takip edebilirsin.</p>
        <PbLink to="/iade">İade ve değişim</PbLink></template
      >
      <p class="muted">Ödev kapsamında gönderi ve iade işlemleri simüle edilir.</p>
    </template>
    <template v-else>
      <h3>Bir beden seç</h3>
      <SizePicker :sizes="item.sizes" v-model="size" /><PbRule />
      <table>
        <thead>
          <tr>
            <th>Bölge</th>
            <th>CM</th>
            <th>İnç</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in rows" :key="r.label">
            <td>{{ r.label }}</td>
            <td>{{ r.cm.toFixed(1) }}</td>
            <td>{{ (r.cm / 2.54).toFixed(1) }}</td>
          </tr>
        </tbody>
      </table>
      <PbButton outline @click="cart.add(item, size)">Sepetime ekle</PbButton><PbRule />
      <h3>{{ tab ? 'Ölçülerimi nasıl alabilirim?' : 'Ürün nasıl ölçülür?' }}</h3>
      <p v-if="item.category === 'ayakkabi'">Topuk ile en uzun parmak arasındaki mesafeyi ölç.</p>
      <p v-else-if="item.sizes.length === 1">Aksesuarlar tek beden olarak listelenir.</p>
      <p v-else>
        {{ tab ? 'Mezurayı sıkmadan çevreni ölç.' : 'Ürünü düz zemine sererek iki kenar arasını ölç.' }}
        {{
          lower
            ? 'Bel ve basen hizasını esas al.'
            : 'Göğüs hizasını ve omuzdan etek ucuna kadar olan boyu kontrol et.'
        }}
      </p>
      <small>Örnek ölçülerdir. Gerçek ürünler için kullanılmaz.</small>
    </template>
  </section>
</template>
