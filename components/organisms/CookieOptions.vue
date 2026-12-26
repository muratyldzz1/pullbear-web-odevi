<script setup lang="ts">
defineEmits<{ back: [] }>()
const ui = useUiStore()
const settings = reactive({ personal: false, analytics: false, ads: false, social: false })
const groups = [
  [
    'privacy',
    'Gizliliğin',
    'Bu çalışma tercihlerini yalnızca bu tarayıcıda saklar. Bir bölüm seçerek isteğe bağlı izinleri değiştirebilirsin. Seçimler dış hizmetleri etkinleştirmez.',
  ],
  [
    'essential',
    'Gerekli çerezler',
    'Oturumun devam etmesini, alışveriş sepetini ve tercihlerini hatırlamayı sağlar.',
  ],
  [
    'personal',
    'İşlev ve kişiselleştirme',
    'Mağaza görünümü ve öneriler için tercih seçeneğini gösterir.',
  ],
  [
    'analytics',
    'Analiz çerezleri',
    'Ziyaret istatistikleriyle ilgili örnek izindir. Harici ölçüm yapılmaz.',
  ],
  [
    'ads',
    'Reklam çerezleri',
    'Kişiselleştirilmiş reklamlar için örnek izindir. Bu projede reklam gösterilmez.',
  ],
  [
    'social',
    'Sosyal medya',
    'Sosyal ağ bağlantıları için örnek izindir. Harici takip kodu kullanılmaz.',
  ],
] as const
const current = ref<(typeof groups)[number]>(groups[0])
const option = computed(() => {
  const key = current.value[0]
  return key === 'privacy' || key === 'essential' ? undefined : key
})
onMounted(() => {
  try {
    const stored = JSON.parse(localStorage.getItem('pb-consent') || '{}')
    for (const key of Object.keys(settings) as (keyof typeof settings)[])
      settings[key] = stored[key] === true
  } catch {}
})
function save(all?: boolean) {
  if (all !== undefined) settings.social = settings.ads = settings.analytics = settings.personal = all
  const initial = ui.panel === 'consent'
  ui.open('')
  try {
    localStorage.setItem('pb-consent', JSON.stringify(settings))
    localStorage.setItem('analytics', settings.analytics ? 'yes' : 'no')
    if (!initial) ui.toast('Çerez tercihlerin kaydedildi')
  } catch {
    ui.toast('Tarayıcı tercihleri kaydedemedi.')
  }
}
</script>
<template>
  <section v-if="ui.panel === 'consent'" class="cookie-intro" tabindex="-1">
    <p>
      Bu mağazada oturumunu açık tutmak, sepetini ve tercihlerini hatırlamak için tarayıcı
      depolamasını kullanıyoruz. Kişiselleştirme, analiz, reklam ve sosyal medya seçeneklerinin
      tümünü kabul edebilir, isteğe bağlı çerezleri reddedebilir veya her biri için ayrı karar
      verebilirsin. Bu ders projesinde seçimlerin yalnızca bu tarayıcıda saklanır. Reklam ve analiz
      hizmetlerine veri gönderilmez. Tercihlerini istediğin zaman değiştirebilirsin.
      <NuxtLink class="under" to="/cerez-politikasi" @click="ui.open('')">Çerez Politikası</NuxtLink>
    </p>
    <PbButton @click="save(true)">Çerezleri Kabul Et</PbButton>
    <PbButton @click="save(false)">Çerezleri Reddet</PbButton>
    <PbButton outline @click="ui.open('preferences')">Çerez Ayarları</PbButton>
  </section>
  <section v-else class="consent">
    <div class="consent-title">
      <PbMark />
      <h2>Gizlilik tercihleri</h2>
      <button aria-label="Kapat" @click="$emit('back')"><PbIcon name="X" :size="20" /></button>
    </div>
    <div class="consent-content">
      <nav aria-label="Çerez kategorileri">
        <button v-for="g in groups" :key="g[0]" :aria-pressed="g[0] === current[0]" @click="current = g">
          {{ g[1] }}
        </button>
      </nav>
      <div class="consent-copy">
        <h3>{{ current[1] }}</h3>
        <p>{{ current[2] }}</p>
        <FormAgree v-if="option" v-model="settings[option]">Bu tercihi etkinleştir</FormAgree>
        <b v-else-if="current[0] === 'essential'">Her zaman açık</b>
        <div v-else>
          <NuxtLink class="under" to="/cerez-politikasi" @click="ui.open('')">Çerez politikası</NuxtLink>
          <p><button class="under" @click="save(false)">İsteğe bağlı olanları reddet</button></p>
        </div>
      </div>
    </div>
    <div class="consent-actions">
      <PbButton outline @click="save()">Seçimlerimi kaydet</PbButton
      ><PbButton @click="save(true)">Tümünü kabul et</PbButton>
    </div>
  </section>
</template>
<style scoped>
.cookie-intro {
  display: grid;
  gap: 12px;
  margin: auto;
  max-width: 900px;
  padding: 32px 32px calc(32px + env(safe-area-inset-bottom, 0px));
  text-align: center;
  outline: none;
  color: black;
  --dark: black;
}
.cookie-intro p {
  font-size: 12.5px;
  line-height: 16px;
  padding-inline: 45px;
  text-wrap: pretty;
  margin: 0 0 20px;
}
.cookie-intro .btn {
  margin: 0;
  font-size: 13px;
  min-height: 40px;
  padding: 8px 12px;
}
@media (max-width: 480px), (max-height: 500px) {
  .cookie-intro {
    padding: 20px 16px calc(20px + env(safe-area-inset-bottom, 0px));
  }
  .cookie-intro p {
    margin-bottom: 8px;
    padding: 0;
  }
}

.consent {
  display: grid;
  grid-template-rows: auto 1fr auto;
  min-height: min(592px, calc(100dvh - 36px));
  background: #f8f8f8;
}
.consent-title {
  padding: 28px 32px 20px;
  border-bottom: 1px solid #ddd;
  position: relative;
}
.consent-title h2 {
  margin: 7px 0 0 64px;
  font-size: 18px;
  font-weight: 500;
}
.consent-title :deep(.mark) {
  width: 156px;
  height: auto;
}
.consent-title button {
  position: absolute;
  right: 22px;
  top: 26px;
}
.consent-content {
  display: grid;
  grid-template-columns: 31% 1fr;
  align-items: start;
}
nav {
  display: grid;
}
nav button {
  text-align: left;
  padding: 12px 25px 12px 32px;
  font-size: 15px;
  border-bottom: 1px solid #ddd;
  line-height: 1.25;
}
nav button[aria-pressed='true'] {
  background: #eee;
  box-shadow: inset 0 0 0 1px #888;
  font-weight: bold;
}
.consent-copy {
  padding: 26px 32px;
  font-size: 13px;
}
.consent-copy h3 {
  font-size: 15px;
  font-weight: 500;
}
.consent-actions {
  display: flex;
  gap: 26px;
  padding: 24px 32px;
}
.consent-actions .btn {
  min-height: 54px;
  margin: 0;
  font-size: 13px;
  font-weight: bold;
}
@media (max-width: 620px) {
  .consent-title {
    padding: 20px;
  }
  .consent-title h2 {
    margin-left: 0;
    font-size: 16px;
  }
  .consent-content {
    display: block;
  }
  nav {
    grid-template-columns: 1fr 1fr;
  }
  nav button {
    padding: 10px 14px;
    font-size: 13px;
  }
  .consent-copy {
    padding: 20px;
  }
  .consent-actions {
    gap: 10px;
    padding: 16px;
    position: sticky;
    bottom: 0;
    background: #f8f8f8;
  }
  .consent-actions .btn {
    padding: 8px;
    line-height: 1.2;
  }
}
</style>
