<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
const auth = useAuthStore()
useMeta('Yorumlarım')
const removeId = ref('')
function remove() {
  auth.reviews = auth.reviews.filter((r) => r.id !== removeId.value)
  removeId.value = ''
}
</script>
<template>
  <section>
    <PbTitle>Yorumlarım</PbTitle
    ><ContentState :empty="!auth.reviews.length" message="Henüz yorumun yok."
      ><div v-for="r in auth.reviews" :key="r.id" class="my-review">
        <NuxtLink :to="'/urun/' + r.product.id"
          ><PbImage :src="r.product.images[0]" :alt="r.product.name" /></NuxtLink
        ><ReviewLine :name="r.product.name" :body="r.body" :stars="r.stars"
          ><PbLink :to="'/urun/' + r.product.id">Ürün</PbLink> ·
          <span v-if="removeId === r.id" class="row"
            >Yorum silinsin mi?<button class="under" @click="remove">Evet</button
            ><button class="under" @click="removeId = ''">Vazgeç</button></span
          >
          <button v-else class="under" @click="removeId = r.id">Sil</button></ReviewLine
        >
      </div></ContentState
    >
    <PbLink v-if="!auth.reviews.length" to="/kategori/yeni">Ürünlere göz at</PbLink>
  </section>
</template>
