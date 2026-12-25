<script setup lang="ts">
const reference = useReference()
useMeta('Biz kimiz?', 'Markanın hikâyesi ve bu eğitim projesi.')
</script>
<template>
  <article class="feature-split">
    <section>
      <h1>Konsept</h1>
      <h2>Sokak modası ve gençlik</h2>
      <p>
        Pull&amp;Bear, günlük giyimde sokak stilinden ilham alıyor. Jean, tişört ve ceketlerle başlayan
        kombinleri farklı kalıplar, kumaşlar ve aksesuarlarla tamamlayabilirsin.
      </p>
      <p>
        Bu sınıf projesinde kadın ve erkek koleksiyonlarını gezebilir, beden seçeneklerine bakabilir ve
        beğendiğin parçalarla bir istek listesi hazırlayabilirsin.
      </p>
      <PbLink to="/markalar">Koleksiyonları incele</PbLink>
      <h3>Tarihçe</h3>
      <p>
        Pull&amp;Bear, 1991 yılında Inditex bünyesinde kuruldu. Markanın yıllar içinde nasıl değiştiğini
        kendi anlatımıyla inceleyebilirsin.
      </p>
      <a
        href="https://www.pullandbear.com/tr/page/company.html"
        rel="noopener noreferrer"
        target="_blank"
        class="under"
        >Marka geçmişi</a
      >
      <h3>Mağazalar</h3>
      <PbLink to="/magazalar">Örnek mağazaları incele</PbLink>
      <h3 id="bilgiler">Resmî bilgiler</h3>
      <p>Bu bağımsız eğitim uygulaması marka adına satış, destek veya ödeme işlemi yapmaz.</p>
      <PbLink to="/iletisim">İletişim</PbLink>
    </section>
    <img :src="reference ? '/yerel/woman.jpg' : '/img/hero0.webp'" alt="Kadın koleksiyonu" />
  </article>
</template>
