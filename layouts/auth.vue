<script setup lang="ts">
const reference = useReference()
</script>
<template>
  <main id="content" class="auth-page">
    <div class="account-box">
      <NuxtLink class="brand-login" to="/" aria-label="Ana sayfa"
        ><PbMark :photo="reference ? '/yerel/logo_pull_black_new.svg' : undefined" /></NuxtLink
      ><slot />
    </div>
    <img
      class="account-cover"
      :src="reference ? '/yerel/SRA_HIGHLIGHT_FIESTA3.jpg' : '/img/hero0.webp'"
      alt=""
    />
  </main>
</template>
<style>
.auth-page {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100svh;
}
.account-cover {
  height: 100dvh;
  position: sticky;
  top: 0;
  object-position: center 28%;
}
.account-box {
  width: min(355px, 88%);
  margin: 48px auto 40px;
}
.brand-login {
  display: block;
  width: max-content;
  margin-bottom: 34px;
}
.brand-login .mark {
  width: 144px;
  height: 25px;
}
.account-box .title,
.account-box h2 {
  font-size: 15px;
  font-weight: 600;
  margin: 0 0 24px;
}
.account-box .text-input {
  border: 1px solid #111;
  padding: 12px;
  height: 48px;
  font-size: 13px;
}
.account-box .field {
  margin: 18px 0 24px;
}
.account-box .field:has(input[placeholder]) .label {
  position: absolute;
  clip-path: inset(50%);
  width: 1px;
  height: 1px;
}
.account-box .btn {
  height: 40px;
  min-height: 40px;
  font-size: 13px;
  margin: 12px 0;
}
.account-box .hint {
  font-size: 12px;
  margin: 18px 0;
  padding: 10px 12px;
}
.account-box .providers {
  margin-top: 34px;
  font-size: 13px;
}
@media (max-width: 740px) {
  .auth-page {
    display: block;
  }
  .account-cover {
    display: none;
  }
  .account-box {
    margin: 32px auto;
  }
}
</style>
