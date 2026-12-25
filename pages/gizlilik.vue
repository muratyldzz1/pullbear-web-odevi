<script setup lang="ts">
useMeta('Gizlilik politikası', 'Ders uygulamasının gizlilik politikası belgesi.')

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
    <article class="policy-paper privacy">
      <h1>Gizlilik politikası</h1>
      <h2>Gizlilik politikasının özeti</h2>
      <ol>
        <li>
          <b>Uygulamanın amacı</b> Bu sayfalar web programlama dersinde bir mağazanın alışveriş akışını
          göstermek için hazırlandı. Yalnızca örnek bilgiler kullan.
        </li>
        <li>
          <b>Hesap bilgileri</b> Profil, adresler, siparişler, favoriler ve yorumlar kullanıcıya göre
          ayrılır. Firebase açıkken oturum işlemlerini Firebase Authentication yürütür. Örnek hesap
          verileri Firestore'a kaydedilir.
        </li>
        <li>
          <b>Yerel kullanım</b> Çevrimdışı örnekte bilgiler bu tarayıcıda saklanır. Misafir siparişi
          bellekte kalır. <PbLink to="/cerez-politikasi">Depolama ayrıntılarına bak.</PbLink>
        </li>
        <li>
          <b>Paylaşım</b> Gerçek mağazaya sepet, adres veya ödeme talimatı iletilmez. Destek seçenekleri
          yalnızca uygulama içi yönlendirme yapar.
        </li>
        <li>
          <b>Veri yönetimi</b> Hesabından kayıtlı adreslerini ve yorumlarını silebilirsin. Tarayıcının
          site verilerini temizlemek Firebase kayıtlarını etkilemez.
          <PbLink to="/hesabim">Hesabım</PbLink>
        </li>
      </ol>
      <footer>Ders projesi · 1</footer>
    </article>
  </div>
</template>
