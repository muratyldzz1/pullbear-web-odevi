<script setup lang="ts">
const props = defineProps<{
  category: string
  topics?: {
    title: string
    icon: 'Store' | 'Truck' | 'Package' | 'MapPin' | 'RotateCcw' | 'CreditCard'
    text: string
    to?: string
    action?: string
  }[]
}>()
const route = useRoute()
const search = ref('')
const mounted = ref(false)
onMounted(() => {
  mounted.value = true
})
const current = computed(() =>
  mounted.value ? props.topics?.find((t) => t.title === route.query.konu) : undefined,
)
const rest = computed(() => props.topics?.filter((t) => t !== current.value))
const answer = ref('')
watch(current, () => {
  answer.value = ''
  if (!route.hash) window.scrollTo(0, 0)
})
</script>
<template>
  <article class="topic-body">
    <h1>Yardım</h1>
    <form class="topic-search" @submit.prevent="navigateTo({ path: '/yardim', query: { q: search } })">
      <PbIcon name="Search" :size="20" /><input
        type="search"
        v-model="search"
        aria-label="Yardımda ara"
        placeholder="Sana nasıl yardımcı olabiliriz?"
      />
    </form>
    <nav class="row" aria-label="Yardım yolu">
      <NuxtLink to="/yardim">Ana Sayfa</NuxtLink><PbIcon name="ChevronRight" :size="12" />
      <template v-if="current"
        ><NuxtLink :to="route.path">{{ category }}</NuxtLink
        ><PbIcon name="ChevronRight" :size="12" /><span>{{ current.title }}</span></template
      ><span v-else>{{ category }}</span>
    </nav>
    <template v-if="!current">
      <h2>{{ category }}</h2>
      <div v-if="topics" class="help-tiles">
        <NuxtLink
          v-for="item in topics"
          :key="item.title"
          :to="{ path: route.path, query: { konu: item.title } }"
          ><PbIcon :name="item.icon" :size="42" />{{ item.title }}</NuxtLink
        >
      </div>
      <slot v-else />
    </template>
    <div v-else class="topic-content">
      <section>
        <h2>{{ current.title }}</h2>
        <div class="topic-box">
          <h3>
            {{
              current.title === topics?.[0]?.title && category === 'İadeler'
                ? 'Ürünü nereye bırakabilirim?'
                : current.title === 'Teslimat yöntemleri'
                  ? 'Süre ve ücretler'
                  : current.title
            }}
          </h3>
          <div>
            <slot name="primary" v-if="current === topics?.[0]" />
            <p>{{ current.text }}</p>
            <PbLink v-if="current.to" :to="current.to">{{ current.action }}</PbLink>
          </div>
        </div>
        <slot name="extra" />
        <p><PbLink to="/iletisim">Bizimle iletişime geç</PbLink></p>
        <div class="row feedback">
          <b>Bu bilgi faydalı mıydı?</b><span v-if="answer" role="status">Teşekkürler.</span
          ><template v-else
            ><button v-for="v in ['Evet', 'Hayır']" :key="v" class="under" @click="answer = v">
              {{ v }}
            </button></template
          >
        </div>
      </section>
      <aside>
        <h2>Diğer kategoriler</h2>
        <NuxtLink
          v-for="item in rest"
          :key="item.title"
          class="between"
          :to="{ path: route.path, query: { konu: item.title } }"
          >{{ item.title }}<PbIcon name="ChevronRight" :size="13"
        /></NuxtLink>
      </aside>
    </div>
  </article>
</template>
