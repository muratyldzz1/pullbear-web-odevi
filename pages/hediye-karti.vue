<script setup lang="ts">
useMeta('Hediye kartı', 'Örnek kart oluştur, etkinleştir ve bakiyeyi görüntüle.')
const amount = ref(1000),
  kind = ref('Dijital'),
  action = ref('Alışverişe başla')
const card = ref<{ amount: number; kind: string; active: boolean }>()
const message = ref('')
const checked = ref(false)
const current = computed(() =>
  action.value === 'Alışverişe başla' ? { amount: amount.value, kind: kind.value } : card.value,
)
function select(title: string) {
  checked.value = false
  action.value = title
  message.value = ''
}
const route = useRoute()
onMounted(() => {
  const cached = sessionStorage.getItem('pb-sample-gift')
  if (cached) {
    try {
      card.value = JSON.parse(cached)
    } catch {
      sessionStorage.removeItem('pb-sample-gift')
    }
  }
  if (route.query.islem === 'etkinlestir') select('Etkinleştir')
  if (route.query.islem === 'bakiye') select('Kontrol et')
})
watch(
  card,
  (value) => {
    if (value) sessionStorage.setItem('pb-sample-gift', JSON.stringify(value))
  },
  { deep: true },
)
function create() {
  card.value = { amount: amount.value, kind: kind.value, active: false }
  select('Etkinleştir')
  message.value = 'Örnek kart hazır. Kullanıma açmak için etkinleştir.'
}
function activate() {
  if (!card.value) return
  card.value.active = true
  select('Kontrol et')
  message.value = 'Kart etkinleştirildi.'
}
</script>
<template>
  <article class="info narrow">
    <PbTitle>Hediye kartı</PbTitle>
    <div class="options">
      <PbChoice
        v-for="tab in ['Alışverişe başla', 'Etkinleştir', 'Kontrol et']"
        :key="tab"
        :selected="action === tab"
        @click="select(tab)"
        >{{ tab }}</PbChoice
      >
    </div>
    <div v-if="current" class="gift" :class="{ physical: current.kind === 'Fiziksel' }">
      <span>PULL&amp;BEAR</span>
      <div class="between">
        <small>{{ current.kind }} · DEMO</small><PbPrice :price="current.amount" />
      </div>
    </div>
    <template v-if="action === 'Alışverişe başla'">
      <div class="options">
        <PbChoice
          v-for="k in ['Dijital', 'Fiziksel']"
          :key="k"
          :selected="kind === k"
          @click="kind = k"
          >{{ k }}</PbChoice
        >
      </div>
      <p>Tutar seç</p>
      <div class="options">
        <PbChoice
          v-for="n in [800, 1000, 1500, 2000, 5000]"
          :key="n"
          :selected="amount === n"
          @click="amount = n"
          >{{ n }} TL</PbChoice
        >
      </div>
      <PbButton @click="create">{{ card ? 'Örnek kartı yenile' : 'Örnek kart oluştur' }}</PbButton>
    </template>
    <template v-else-if="card"
      ><p class="hint">Örnek kart · DEMO-0101</p>
      <p role="status">{{ message }}</p>
      <template v-if="action === 'Etkinleştir'">
        <p v-if="card.active">Kartın zaten etkin.</p>
        <PbButton v-else @click="activate">Kartı etkinleştir</PbButton>
      </template>
      <PbButton v-else-if="card.active && !checked" @click="checked = true">Bakiye sorgula</PbButton>
      <p v-else-if="card.active">
        Kullanılabilir örnek bakiye <b><PbPrice :price="card.amount" /></b>
      </p>
      <p v-else>
        Önce kartını <button class="under" @click="select('Etkinleştir')">etkinleştir</button>.
      </p>
    </template>
    <p v-else>
      Henüz kartın yok. <button class="under" @click="select('Alışverişe başla')">Kart oluştur</button>
    </p>
    <p class="muted">
      Bu deneme kartı yalnızca sayfa açıkken geçerlidir. Ödeme, harcama ve gönderim yapılmaz.
    </p>
    <PbLink to="/hizmetler">Hizmetler</PbLink>
  </article>
</template>
<style scoped>
.gift {
  max-width: 420px;
  border-radius: 12px;
  background: linear-gradient(150deg, #a1bcf4, #d5f3e6);
  color: #16264c;
  margin: 28px auto;
  letter-spacing: -1px;
}
.gift.physical {
  background: #571f18;
}
.gift small {
  font-size: 12px;
  letter-spacing: 1px;
  text-transform: uppercase;
}
</style>
