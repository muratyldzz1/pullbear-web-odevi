<script setup lang="ts">
useMeta('Kullanım koşulları', 'Ders uygulamasının ön bilgilendirme belgesi.')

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
    <article class="policy-paper terms">
      <h1>Ön bilgilendirme</h1>
      <h2>1. Kullanım koşulları</h2>
      <p>
        Bu uygulama bir web programlama ders projesidir. Katalog, fiyatlar, indirimler ve teslim süreleri
        örnek alışverişi göstermek için hazırlanmıştır. Buradaki işlemler satış sözleşmesi oluşturmaz.
      </p>
      <h2>2. Örnek hesap</h2>
      <p>
        Bu çalışma için ayrı bir deneme hesabı kullan. Gerçek mağaza şifreni, telefonunu, adresini veya
        banka bilgilerini girme. Misafir akışında örnek adres hazır gelir.
      </p>
      <h2>3. Sepet ve ödeme</h2>
      <p>
        İki parçada %5, üç ve üzeri parçada %10 indirim uygulanır. Geçerli bir örnek kod, adet
        indiriminin yerine geçer. Hızlı teslimat seçimi toplama eklenir. Ödeme sayfası yalnızca deneme
        kodu kabul eder.
      </p>
      <h2>4. Teslimat, iptal ve iade</h2>
      <p>
        Fiziksel ürün gönderilmez ve ücret alınmaz. Üye hesabındaki hazırlanan siparişler iptal
        edilebilir. Teslim edilmiş örnek sipariş için
        <PbLink to="/iade">iade adımlarını</PbLink> inceleyebilirsin.
      </p>
      <PbLink to="/gizlilik">Gizlilik politikası</PbLink>
      <footer>Ders projesi · 1</footer>
    </article>
  </div>
</template>
