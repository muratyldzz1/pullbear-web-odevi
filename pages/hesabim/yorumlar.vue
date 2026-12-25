<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
const auth = useAuthStore()
useMeta('Yorumlarım')
</script>
<template>
  <section>
    <PbTitle>Yorumlarım</PbTitle
    ><ContentState :empty="!auth.reviews.length" message="Henüz yorumun yok."
      ><ReviewLine
        v-for="r in auth.reviews"
        :key="r.id"
        :name="r.product.name"
        :body="r.body"
        :stars="r.stars"
        ><PbLink :to="'/urun/' + r.product.id">Ürün</PbLink> ·
        <button class="under" @click="auth.reviews = auth.reviews.filter((x) => x.id !== r.id)">
          Sil
        </button></ReviewLine
      ></ContentState
    >
  </section>
</template>
