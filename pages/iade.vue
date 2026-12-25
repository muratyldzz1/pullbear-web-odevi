<script setup lang="ts">
useMeta(
  'İade ve değişim',
  'Teslim edilmiş örnek siparişin için Hesabım bölümünde Siparişlerim ekranını aç.',
)
</script>
<template>
  <article class="info narrow">
    <PbTitle>İade ve değişim</PbTitle>
    <p>Teslim edilmiş örnek siparişin için Hesabım bölümünde Siparişlerim ekranını aç.</p>
    <p>
      Sipariş ayrıntısında İade talebi oluştur seçeneğine bas. Durum değişikliğini aynı ekrandan
      izleyebilirsin. Başka bir beden için yeni bir demo siparişi oluştur. Fiziksel teslimat ve para
      iadesi yapılmaz.
    </p>
    <SectionFold id="cayma" title="Cayma hakkı"
      >Bu örnek siparişi iptal etmek için hazırlık aşamasındaki siparişini seç. Teslim edilmişse iade
      adımını kullan.</SectionFold
    ><PbLink to="/hesabim/siparisler">Siparişlerime git</PbLink>
  </article>
</template>
