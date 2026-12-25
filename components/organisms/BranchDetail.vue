<script setup lang="ts">
import type { Branch } from '~/types'
const props = defineProps<{ branch: Branch; index: number }>()
const cart = useCartStore(),
  ui = useUiStore(),
  reference = useReference()
const panel = ref<HTMLDialogElement>(),
  map = ref(false),
  days = ref<string[]>([]),
  now = ref('')
const sections = [
  { key: 'kadin', title: 'Kadın', photo: reference ? '/yerel/woman.jpg' : '/img/w1.webp' },
  { key: 'erkek', title: 'Erkek', photo: reference ? '/yerel/man.jpg' : '/img/m0.webp' },
]
function hours() {
  const date = new Date()
  const local = new Date(date.getTime() + 10800000)
  const minutes = local.getUTCHours() * 60 + local.getUTCMinutes()
  const [start, end] = props.branch.hours.split(' – ').map((t) => {
    const [h, m] = t.split('.').map(Number)
    return h * 60 + m
  })
  now.value = minutes >= start && minutes < end ? 'Açık' : 'Kapalı'
  days.value = branchWeek(date)
}
onMounted(hours)
function show(location: boolean) {
  hours()
  map.value = location
  panel.value?.showModal()
}
</script>
<template>
  <section class="branch-view">
    <div class="row">
      <strong class="monogram">PB</strong>
      <h1>{{ branch.name }}</h1>
    </div>
    <p>{{ branch.area }}, {{ branch.city }} · Örnek mağaza</p>
    <p>
      <b v-if="now">{{ now }} · </b>{{ branch.hours }}
    </p>
    <button class="under" @click="show(false)">Daha fazla bilgi</button>
    <h2>Bölümler</h2>
    <div class="departments">
      <NuxtLink v-for="g in sections" :key="g.key" :to="'/' + g.key"
        ><PbImage :src="g.photo" :alt="g.title" /><span class="between"
          >{{ g.title }}<PbIcon name="ArrowUpRight" /></span
      ></NuxtLink>
    </div>
    <h2>Mağaza bilgileri</h2>
    <button class="between branch-row" @click="show(false)">
      Çalışma saatleri<PbIcon name="ChevronRight" />
    </button>
    <button class="between branch-row" @click="show(true)">
      Nasıl gidilir?<PbIcon name="ChevronRight" />
    </button>
    <h2>Öne çıkan hizmetler</h2>
    <div class="services">
      <span>Mağazadan teslim</span><span>Online siparişler</span><span>Wi-Fi</span>
    </div>
    <SectionFold title="Sepetimdeki ürünler bu mağazada var mı?">
      <ClientOnly
        ><p v-if="!cart.items.length">Sepetin boş.</p>
        <div class="between stock-line" v-for="line in cart.items" :key="line.product.id + line.size">
          <NuxtLink :to="'/urun/' + line.product.id">{{ line.product.name }} · {{ line.size }}</NuxtLink>
          <b>{{ demoStock(index, line.product, line.size) ? 'Mevcut' : 'Tükendi' }}</b>
        </div>
        <p class="muted">Stoklar ders için örnektir.</p>
        <button class="under" @click="ui.open('cart')">Sepeti görüntüle</button></ClientOnly
      >
    </SectionFold>
    <dialog
      ref="panel"
      class="drawer branch-panel"
      :aria-label="branch.name + ' mağazası'"
      @click.self="panel?.close()"
    >
      <div class="panel-shell">
        <PanelTitle :title="branch.name" @close="panel?.close()" />
        <div class="panel-body">
          <div class="tabs">
            <button
              v-for="(label, i) in ['Çalışma saatleri', 'Harita']"
              :key="label"
              :aria-pressed="map === !!i"
              @click="map = !!i"
            >
              {{ label }}
            </button>
          </div>
          <p>{{ branch.area }} · {{ branch.city }}</p>
          <template v-if="map"
            ><div class="map-sketch">
              <b>PB · {{ branch.name }}</b>
            </div>
            <p>Örnek konum şeması. Gerçek yol tarifi sunulmaz.</p>
            <NuxtLink class="under" to="/iletisim">İletişim</NuxtLink></template
          >
          <template v-else
            ><div
              v-for="(day, i) in days"
              :key="day"
              class="between branch-row"
              :class="{ bold: i === 0 }"
            >
              <span>{{ i ? day : 'Bugün' }}</span
              ><span>{{ branch.hours }}</span>
            </div>
            <p class="muted">Türkiye saati · Örnek çalışma programı</p></template
          >
        </div>
      </div>
    </dialog>
  </section>
</template>
<style scoped>
.branch-view {
  margin: 55px 5.5vw;
  max-width: 900px;
}
.monogram {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid;
  font-size: 16px;
  letter-spacing: -1px;
}
.branch-view h1 {
  font-size: 24px;
  font-weight: bold;
}
.branch-view p {
  margin: 12px 0;
}
.branch-view h2 {
  margin: 60px 0 23px;
  font-weight: 600;
  font-size: 18px;
}
.departments {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  max-width: 520px;
  gap: 8px;
}
.departments img {
  aspect-ratio: 2/3;
  height: auto;
}
.departments span,
.stock-line {
  padding: 12px 0;
}
.branch-row {
  width: 100%;
  height: 56px;
  border-bottom: 1px solid var(--line);
}
.services {
  display: flex;
  gap: 26px;
  margin-bottom: 34px;
  flex-wrap: wrap;
}
.map-sketch {
  display: grid;
  place-items: center;
  height: 275px;
  background:
    repeating-linear-gradient(55deg, transparent 0 62px, #fff 62px 68px),
    repeating-linear-gradient(-30deg, #e9e8e4 0 46px, #fff 46px 53px);
}
.map-sketch b {
  box-shadow: 0 4px 12px #0002;
  background: #111;
  color: white;
  padding: 10px;
}
@media (max-width: 740px) {
  .branch-view {
    margin: 25px 16px;
  }
  .branch-view h2 {
    margin-top: 36px;
  }
}
</style>
