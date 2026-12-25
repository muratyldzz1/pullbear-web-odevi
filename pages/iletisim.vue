<script setup lang="ts">
useMeta('İletişim', 'İade, teslimat ve ürünler için örnek destek ekranı.')
const reference = useReference()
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
  <article class="feature-split support">
    <section>
      <h1>İletişim</h1>
      <section v-for="[name, icon, action] in channels" :key="name">
        <h2>
          <PbIcon v-if="name === 'WhatsApp'" :name="icon" :size="22" />{{ name }}
          <span>· Örnek destek</span>
        </h2>
        <p v-if="name === 'E-posta'">
          Mesaj göndermeden ilgili yardım başlığını seçerek adres, sipariş veya iade bilgilerine
          ulaşabilirsin.
        </p>
        <p v-else>
          Sanal asistan desteği<br />Sipariş, teslimat, hesap veya iade konusunda yardım al.<br />Bu ders
          uygulamasında görüşme başlatılmaz ve dışarı mesaj gönderilmez.
        </p>
        <PbButton @click="openChannel(name)">{{ action }}</PbButton>
        <small v-if="name === 'WhatsApp'"
          >Hesap bilgilerinin nasıl saklandığını
          <PbLink to="/gizlilik">gizlilik politikası</PbLink> sayfasında inceleyebilirsin.</small
        >
      </section>
    </section>
    <img :src="reference ? '/yerel/SRA_HIGHLIGHT_FIESTA3.jpg' : '/img/w12.webp'" alt="" />
    <dialog ref="sheet" aria-labelledby="channel-label">
      <div class="between">
        <b id="channel-label">{{ channel }} · Örnek destek</b
        ><button aria-label="Kapat" @click="sheet?.close()"><PbIcon name="X" /></button>
      </div>
      <NuxtLink class="list-link between" v-for="[label, url] in answers" :key="url" :to="url"
        >{{ label }}<PbIcon name="ChevronRight"
      /></NuxtLink>
    </dialog>
  </article>
</template>
<style scoped>
.support > section {
  padding: 70px 0 0;
  width: 100%;
}
.support h1 {
  position: absolute;
  clip-path: inset(50%);
  width: 1px;
  height: 1px;
  overflow: hidden;
}
.support section section {
  border-bottom: 1px solid var(--line);
  padding: 25px 7vw;
}
.support h2 {
  font-size: 23px;
  letter-spacing: -0.025em;
  margin-bottom: 12px;
  line-height: 1.3;
  text-transform: none;
}
.support h2 svg {
  color: #29ad5a;
  vertical-align: middle;
  margin-right: 8px;
}
.support span {
  color: #385ec5;
}
.support p {
  margin: 0 0 18px;
  color: #656565;
  line-height: 1.55;
}
.support .btn {
  width: 100%;
  font-size: 13px;
  font-weight: 400;
  text-transform: none;
  margin: 0;
  line-height: 1.1;
}
.support small {
  display: block;
  margin-top: 22px;
  line-height: 1.6;
}
.support .under {
  display: inline;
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
  .support > section {
    padding-top: 98px;
  }
  .support section section {
    padding: 24px 5vw;
  }
  .support h2 {
    font-size: 20px;
  }
}
</style>
