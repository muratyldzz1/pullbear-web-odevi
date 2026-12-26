<script setup lang="ts">
import type { Gender } from '~/types'
const props = defineProps<{ gender: Gender }>()
const expanded = ref(false)
const men = computed(() => props.gender === 'erkek')
const stories = computed(() =>
  men.value
    ? [
        {
          label: 'Ceket ve Mont',
          to: '/kategori/ceket?gender=erkek',
          photo: 'erkek-ceket.webp',
          height: 4263,
        },
        {
          label: 'Sweatshirt ve kapüşonlu sweatshirt',
          to: '/kategori/sweatshirt?gender=erkek',
          photo: 'erkek-sweatshirt.webp',
          height: 2132,
        },
        {
          label: 'STWD',
          to: '/marka/stwd?gender=erkek',
          title: 'stwd-baslik.webp',
          photo: 'stwd.webp',
          height: 1705,
        },
        {
          label: 'Night Collection',
          to: '/kampanya/party?gender=erkek',
          title: 'gece-baslik.webp',
          photo: 'gece.jpg',
          height: 1620,
        },
        {
          label: 'Ayakkabı',
          to: '/kategori/ayakkabi?gender=erkek',
          photo: 'erkek-ayakkabi.webp',
          height: 2132,
        },
      ]
    : [
        {
          label: 'Ceket ve Mont',
          to: '/kategori/ceket?gender=kadin',
          photo: 'kadin-ceket.webp',
          height: 4263,
        },
        {
          label: 'Creatives',
          to: '/arama?gender=kadin&q=Creatives',
          photo: 'kadin-creatives.webp',
          height: 4263,
        },
        {
          label: 'Ayakkabı',
          to: '/kategori/ayakkabi?gender=kadin',
          photo: 'kadin-ayakkabi.webp',
          height: 4263,
        },
      ],
)
</script>
<template>
  <nav class="stories" :aria-label="men ? 'Erkek koleksiyonları' : 'Kadın koleksiyonları'">
    <NuxtLink v-for="story in stories" :key="story.photo" :to="story.to">
      <img
        v-if="'title' in story && story.title"
        :src="'/yerel/vitrin/' + story.title"
        alt=""
        width="2560"
        height="424"
        loading="lazy"
      />
      <img
        :src="'/yerel/vitrin/' + story.photo"
        alt=""
        :width="story.photo === 'gece.jpg' ? 1080 : 2560"
        :height="story.height"
        :class="{ night: story.photo === 'gece.jpg' }"
        loading="lazy"
      />
      <span class="enter">{{ story.label }}</span>
    </NuxtLink>
  </nav>
  <NewsletterBox />
  <section class="about-collection">
    <h1>{{ men ? 'Erkek' : 'Kadın' }} modası</h1>
    <p v-if="men">
      Günlük bir kombin için jean, sweatshirt ve mont modellerini bir araya getir. Yeni sezonun öne
      çıkan renklerini ve kalıplarını keşfet.
    </p>
    <p v-else>
      Yeni sezon ceketlerini, günlük elbiseleri ve öne çıkan aksesuarları keşfet. Farklı kumaş ve
      kalıpları bir araya getirerek kendi stilini oluştur.
    </p>
    <div v-if="expanded" id="collection-detail">
      <p>
        Serin günlerde <NuxtLink :to="'/kategori/jean?gender=' + gender">jean</NuxtLink> üzerine bir
        <NuxtLink :to="'/kategori/triko?gender=' + gender">triko</NuxtLink> seçebilir, görünümünü
        <NuxtLink :to="'/kategori/ayakkabi?gender=' + gender">botlarla</NuxtLink> tamamlayabilirsin.
      </p>
      <p>
        <NuxtLink :to="'/kategori/yeni?gender=' + gender">Yeni ürünler</NuxtLink> sayfasında beden,
        renk ve fiyat filtreleriyle seçenekleri daralt.
      </p>
    </div>
    <button class="under" :aria-expanded="expanded" @click="expanded = !expanded">
      {{ expanded ? 'Daha az görüntüle' : 'Daha fazlasını görüntüle' }}
    </button>
  </section>
</template>
<style scoped>
.stories {
  width: 79%;
  margin-inline: auto;
}
.stories a {
  display: block;
  padding-top: 0;
}
.stories img {
  width: 100%;
  height: auto;
}
.stories .night {
  aspect-ratio: 16/9;
  object-position: 50% 35%;
}
.stories .enter {
  justify-content: flex-end;
  margin: 10px 0 0;
}
.stories a:hover .enter {
  text-decoration-thickness: 2px;
}
.about-collection {
  width: min(600px, 90%);
  text-align: center;
  margin: 54px auto 44px;
  font-size: 12px;
}
.about-collection h1 {
  font-size: 20px;
  font-weight: 700;
}
.about-collection p {
  margin: 14px 0 0;
  line-height: 16px;
}
.about-collection button {
  min-height: 24px;
  font-weight: 600;
}
.about-collection a {
  text-decoration: underline;
}
@media (max-width: 740px) {
  .stories {
    width: calc(100% - 32px);
  }
  .stories .enter {
    font-size: 13px;
    margin: 8px 0 40px;
  }
  .stories .night {
    aspect-ratio: 2/3;
  }
}
</style>
