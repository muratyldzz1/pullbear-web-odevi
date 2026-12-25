<script setup lang="ts">
useMeta('Çerez politikası', 'Tarayıcıda hangi seçimlerin saklandığını öğren.')
const ui = useUiStore()
</script>
<template>
  <article class="info narrow">
    <PbTitle>Çerez politikası</PbTitle>
    <p>
      Bu eğitim örneğinde misafir sepeti, arama geçmişi, dil ve bülten tercihleri için tarayıcı
      depolaması kullanılır. Örnek kullanıcı oturumu cihazda hatırlanabilir.
    </p>
    <SectionFold title="Gerekli veriler"
      >Oturum ve sepet bilgileri sayfa değiştiğinde alışveriş adımlarının devam etmesini
      sağlar.</SectionFold
    ><SectionFold title="İsteğe bağlı tercihler"
      >Analiz ve reklam izinleri yalnızca örnek bir tercih olarak kaydedilir. Sayfada reklam izleyicisi
      bulunmaz.</SectionFold
    >
    <PbButton @click="ui.open('preferences')">Çerez tercihleri</PbButton
    ><PbLink to="/gizlilik">Gizlilik politikası</PbLink>
  </article>
</template>
