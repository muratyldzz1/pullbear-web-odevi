<script setup lang="ts">
useMeta('Yardım', 'Sıkça sorulan sorular')
</script>
<template>
  <article class="info narrow">
    <PbTitle>Yardım</PbTitle>
    <p>Sıkça sorulan sorular</p>
    <SectionFold title="Bedenimi nasıl seçerim?"
      >Ürün sayfasındaki beden rehberinde ölçülerini karşılaştır. Eklemeden önce beden seç.</SectionFold
    ><SectionFold title="Siparişimi nereden takip ederim?"
      ><PbLink to="/hesabim/siparisler">Siparişlerim</PbLink> sayfasında ürünleri ve son durumu
      görebilirsin.</SectionFold
    ><SectionFold title="İndirim nasıl uygulanır?"
      >İki üründe %5, üç veya daha fazla üründe %10 indirim sepete otomatik uygulanır.</SectionFold
    ><SectionFold title="Kargo ne zaman gelir?"
      ><PbLink to="/teslimat">Örnek gönderi süreleri</PbLink></SectionFold
    ><SectionFold title="Nasıl iade yaparım?"><PbLink to="/iade">İade adımları</PbLink></SectionFold
    ><PbLink to="/iletisim">Bize ulaş</PbLink>
  </article>
</template>
