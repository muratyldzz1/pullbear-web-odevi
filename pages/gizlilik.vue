<script setup lang="ts">
useMeta(
  'Gizlilik politikası',
  'Örnek hesap verileri yerel modda tarayıcında, Firebase modu açıksa bağlı projede tutulur.',
)
</script>
<template>
  <article class="info narrow">
    <PbTitle>Gizlilik politikası</PbTitle>
    <p>Örnek hesap verileri yerel modda tarayıcında, Firebase modu açıksa bağlı projede tutulur.</p>
    <p>
      Gerçek kişisel bilgilerini kullanma. Yerel kayıtları kaldırmak için tarayıcı site verilerini
      temizleyebilirsin. Bu işlem varsa Firebase verilerini silmez. Sepet ve favoriler oturumlar arasında
      korunur.
    </p>
    <PbLink to="/iletisim">İletişim</PbLink>
  </article>
</template>
