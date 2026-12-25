<script setup lang="ts">
useMeta('İletişim', 'Önce konuyu seç, ardından ilgili yardım sayfasına ulaş.')
</script>
<template>
  <article class="info narrow">
    <PbTitle>İletişim</PbTitle>
    <p>Önce konuyu seç, ardından ilgili yardım sayfasına ulaş.</p>
    <p>Bu eğitim uygulaması müşteri hizmetlerine mesaj göndermez.</p>
    <NuxtLink class="list-link" to="/teslimat">Kargom nerede?</NuxtLink
    ><NuxtLink class="list-link" to="/iade">Ürünümü iade etmek istiyorum</NuxtLink
    ><NuxtLink class="list-link" to="/magazalar">Mağaza bilgileri</NuxtLink
    ><NuxtLink class="list-link" to="/sifremi-unuttum">Hesabıma erişemiyorum</NuxtLink>
  </article>
</template>
