<script setup lang="ts">
useMeta('Yapay zekâ kullanımı', 'Ders uygulamasının yapay zekâ kullanımı belgesi.')

function printPage() {
  window.print()
}
</script>
<template>
  <div class="paper-background">
    <nav class="between">
      <PbLink to="/yardim">Yardım merkezi</PbLink
      ><button class="under" @click="printPage">Yazdır / PDF kaydet</button>
    </nav>
    <article class="policy-paper ai">
      <h1>Yapay zekâ kullanımı</h1>
      <p>
        Bu ders projesinde arayüzün hazırlanması, katalog bilgilerinin düzenlenmesi ve testler için yapay
        zekâ desteği kullanıldı. Yapılan işlemler proje günlüğünde açıklanıyor.
      </p>
      <h2>Ürün görselleri</h2>
      <p>
        Ders sürümünde ilk taslaktaki üretilmiş görsellerin yerini fotoğraflar aldı. Stil önerisi
        etiketi, aynı ürünün başka açıdan çekimi yerine farklı bir çekimi gösterir. Kaynak listesi proje
        klasöründedir. Fiyat, stok ve beden bilgileri örnektir.
      </p>
      <PbLink to="/hakkimizda">Proje hakkında</PbLink>
      <footer>Ders projesi · 1</footer>
    </article>
  </div>
</template>
