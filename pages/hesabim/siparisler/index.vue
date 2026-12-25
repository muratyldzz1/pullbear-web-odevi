<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
const auth = useAuthStore()
useMeta('Siparişlerim')
const route = useRoute()
const state = computed(() =>
  route.query.islem === 'iptal' ? 'Hazırlanıyor' : route.query.islem === 'iade' ? 'Teslim edildi' : '',
)
const filtered = computed(() =>
  auth.orders.filter((order) => !state.value || order.status === state.value),
)
</script>
<template>
  <section>
    <PbTitle>Siparişlerim</PbTitle>
    <div v-if="state" class="hint">
      <p>
        {{
          state === 'Hazırlanıyor'
            ? 'İptal etmek istediğin siparişi seç.'
            : 'İade etmek istediğin siparişi seç.'
        }}
      </p>
      <PbLink to="/hesabim/siparisler">Tüm siparişler</PbLink>
    </div>
    <ContentState
      :empty="!filtered.length"
      :message="state ? 'Bu işleme uygun bir siparişin yok.' : 'Henüz siparişin yok.'"
      ><NuxtLink v-for="o in filtered" :key="o.id" :to="'/hesabim/siparisler/' + o.id" class="order-link"
        ><PbImage :src="o.items[0].product.images[0]" :alt="o.items[0].product.name" /><span
          >{{ o.id }} · {{ o.date }}<br />{{ o.status }}</span
        ><PbPrice :price="o.total" /><PbIcon name="ChevronRight" /></NuxtLink
    ></ContentState>
  </section>
</template>
