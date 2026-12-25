<script setup lang="ts">
useMeta('İletişim', 'İade, teslimat ve ürünler için örnek destek ekranı.')
const channel = ref(''),
  sheet = ref<HTMLDialogElement>()
const channels = [
  ['WhatsApp', 'MessageCircle', 'WhatsApp desteği'],
  ['Canlı Sohbet', 'MessageCircle', 'Sohbete başla'],
  ['E-posta', 'Mail', 'Konu seç'],
] as const
const answers = [
  ['Kargom nerede?', '/hesabim/siparisler'],
  ['İade yapmak istiyorum', '/iade'],
  ['Mağaza bilgileri', '/magazalar'],
  ['Hesabıma erişemiyorum', '/sifremi-unuttum'],
]
function openChannel(name: string) {
  channel.value = name
  sheet.value?.showModal()
}
</script>
<template>
  <HelpTopic category="Bizimle iletişime geçin">
    <div class="channels">
      <section v-for="[name, icon, action] in channels" :key="name">
        <PbIcon :name="icon" :size="32" />
        <h3>{{ name }}</h3>
        <small>Örnek destek</small>
        <p>
          {{
            name === 'E-posta'
              ? 'Destek konusuna göre yardım bağlantılarını aç.'
              : 'Sanal asistanla bir konu seçerek ilgili yardım sayfasına ulaş.'
          }}
        </p>
        <PbButton outline @click="openChannel(name)">{{ action }}</PbButton>
      </section>
    </div>
    <p class="muted">
      Ders demosu dışarıya mesaj göndermez. <PbLink to="/gizlilik">Gizlilik politikası</PbLink>
    </p>
    <dialog ref="sheet" aria-labelledby="channel-label">
      <div class="between">
        <b id="channel-label">{{ channel }} · Örnek destek</b
        ><button aria-label="Kapat" @click="sheet?.close()"><PbIcon name="X" /></button>
      </div>
      <NuxtLink class="list-link between" v-for="[label, url] in answers" :key="url" :to="url"
        >{{ label }}<PbIcon name="ChevronRight"
      /></NuxtLink></dialog
  ></HelpTopic>
</template>
<style scoped>
.channels {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}
.channels section {
  padding: 28px;
  border: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  align-items: start;
}
.channels h3 {
  margin: 20px 0 8px;
}
.channels p {
  flex: 1;
}
.channels .btn {
  margin-bottom: 0;
}
dialog {
  margin: auto 0 auto auto;
  width: min(375px, 100%);
  height: 100dvh;
  max-height: none;
  padding: 30px 22px;
  border: 1px solid #111;
}
dialog::backdrop {
  background: #0004;
  backdrop-filter: blur(5px);
}
@media (max-width: 740px) {
  .channels {
    grid-template-columns: 1fr;
  }
}
</style>
