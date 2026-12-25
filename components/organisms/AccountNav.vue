<script setup lang="ts">
const route = useRoute()
const auth = useAuthStore()
const { $account } = useNuxtApp()
</script>
<template>
  <nav aria-label="Hesabım" class="account-nav">
    <b class="account-name">{{ auth.user?.name }}</b> <NuxtLink to="/hesabim">Profilim</NuxtLink
    ><NuxtLink to="/hesabim/siparisler" :class="{ bold: route.path.startsWith('/hesabim/siparisler') }"
      >Siparişlerim</NuxtLink
    ><NuxtLink to="/hesabim/adresler">Adreslerim</NuxtLink
    ><NuxtLink to="/favoriler">İstek listem</NuxtLink
    ><NuxtLink to="/hesabim/yorumlar">Yorumlarım</NuxtLink
    ><button @click="$account.logout">Çıkış yap</button>
  </nav>
</template>
