<script setup lang="ts">
useMeta('İletişim', 'İade, teslimat ve ürünler için örnek destek ekranı.')
const channel = ref(''),
  topic = ref(''),
  answers = [
    ['Kargom nerede?', '/hesabim/siparisler'],
    ['İade yapmak istiyorum', '/iade'],
    ['Mağaza bilgileri', '/magazalar'],
    ['Hesabıma erişemiyorum', '/sifremi-unuttum'],
  ]
</script>
<template>
  <article class="info narrow">
    <PbTitle>Bizimle iletişime geç</PbTitle>
    <p>Demo destek ekranı. Mesajlar dışarı gönderilmez.</p>
    <div class="options">
      <PbChoice
        v-for="name in ['WhatsApp', 'Sohbet', 'E-posta']"
        :key="name"
        :selected="channel === name"
        @click="channel = name"
        >{{ name }}</PbChoice
      >
    </div>
    <section v-if="channel" class="hint">
      <b>{{ channel }} · Örnek destek</b>
      <p>Bir konu seçerek ilgili işlem ekranına ulaşabilirsin.</p>
    </section>
    <button
      v-for="[title] in answers"
      :key="title"
      class="list-link wide between"
      @click="topic = title"
    >
      {{ title }}<PbIcon name="ChevronRight" />
    </button>
    <NuxtLink class="btn" v-if="topic" :to="answers.find((a) => a[0] === topic)?.[1] || '/yardim'"
      >{{ topic }} · Devam et</NuxtLink
    ><PbLink to="/yardim">Yardım merkezi</PbLink>
  </article>
</template>
