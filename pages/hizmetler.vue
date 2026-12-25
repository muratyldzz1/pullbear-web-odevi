<script setup lang="ts">
const reference = useReference()
useMeta('Hizmetler', 'Mağazalar, hediye kartları ve giysi bakımı.')
const links = [
  ['Hediye kartı', '/hediye-karti'],
  ['Mağaza bul', '/magazalar'],
  ['Teslimat seçenekleri', '/teslimat'],
  ['İade ve değişim', '/iade'],
  ['Sipariş takibi', '/hesabim/siparisler'],
]
</script>
<template>
  <article class="feature-split">
    <section>
      <h1>Hediye kartı</h1>
      <p>
        Sevdiğin birine hediye seçerken beden veya renk konusunda kararsız kaldıysan seçimi ona
        bırakabilirsin. Dijital veya fiziksel kart tasarımını seçip tutarını belirle.
      </p>
      <p>
        Bu ders örneğinde kartı oluşturduktan sonra etkinleştirme ve bakiye adımlarını deneyebilirsin.
        Örnek kartın parasal değeri yoktur.
      </p>
      <NuxtLink class="btn outline" to="/hediye-karti">Hediye kartı oluştur</NuxtLink>
      <p style="margin-top: 40px">DAHA FAZLA BİLGİ</p>
      <PbLink to="/hediye-karti?islem=etkinlestir">Kartını etkinleştir</PbLink>
      <PbLink to="/hediye-karti?islem=bakiye">Bakiye sorgula</PbLink>
      <h3>Alışveriş hizmetleri</h3>
      <NuxtLink class="list-link between" v-for="[label, to] in links" :key="to" :to="to"
        >{{ label }}<PbIcon name="ChevronRight"
      /></NuxtLink>
      <h3 id="bakim">Giysi bakımı</h3>
      <p>
        Ürün etiketindeki talimatları esas al. İşaretler, hangi işlemlerin kumaşa uygun olduğunu
        gösterir.
      </p>
      <SectionFold title="Yıkama"
        >Leğen içindeki sayı en yüksek yıkama sıcaklığını gösterir. El işareti bulunan ürünü elde
        yıka.</SectionFold
      >
      <SectionFold title="Kurutma"
        >Kare içindeki daire kurutma makinesini belirtir. Üstü çiziliyse makine kullanma.</SectionFold
      >
      <SectionFold title="Ütüleme"
        >Ütü simgesinde daha az nokta daha düşük sıcaklık anlamına gelir. Üzeri çizilmişse
        ütüleme.</SectionFold
      >
      <SectionFold title="Kumaşlar"
        >Hassas örgü ve denim için ürün etiketindeki yıkama talimatlarını takip et.</SectionFold
      >
      <SectionFold title="Ayakkabı bakımı"
        >Temizleme malzemesini seçerken ayakkabının sayasındaki malzeme bilgisine başvur.</SectionFold
      >
      <PbLink to="/yardim">Sıkça sorulan sorular</PbLink>
    </section>
    <img :src="reference ? '/yerel/man.jpg' : '/img/m5.webp'" alt="Erkek koleksiyonu" />
  </article>
</template>
