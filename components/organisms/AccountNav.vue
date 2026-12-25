<script setup lang="ts">
const { $account } = useNuxtApp()
</script>
<template>
  <nav class="account-nav">
    <NuxtLink to="/hesabim">Profilim</NuxtLink><NuxtLink to="/hesabim/siparisler">Siparişlerim</NuxtLink
    ><NuxtLink to="/hesabim/adresler">Adreslerim</NuxtLink
    ><NuxtLink to="/favoriler">İstek listem</NuxtLink
    ><NuxtLink to="/hesabim/yorumlar">Yorumlarım</NuxtLink
    ><button @click="$account.logout">Çıkış yap</button>
  </nav>
</template>
