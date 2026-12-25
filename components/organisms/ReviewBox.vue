<script setup lang="ts">
import type { Product } from '~/types'
const props = defineProps<{ item: Product }>(),
  auth = useAuthStore(),
  ui = useUiStore()
const text = ref(''),
  stars = ref(5),
  failed = ref(false)
const reviews = computed(() => auth.reviews.filter((r) => r.product.id === props.item.id))
function send() {
  failed.value = text.value.trim().length < 4
  if (failed.value) return
  auth.reviews.unshift({
    id: crypto.randomUUID(),
    product: props.item,
    stars: stars.value,
    body: text.value.trim(),
  })
  text.value = ''
  ui.toast('Yorumun kaydedildi')
}
</script>
<template>
  <SectionFold :title="'Değerlendirmeler (' + (reviews.length + 1) + ')'"
    ><ReviewLine
      name="Örnek değerlendirme"
      :stars="4"
      body="Rengi fotoğraftaki gibi. Günlük kullanıma uygun."
    /><ReviewLine v-for="r in reviews" :key="r.id" name="Sen" :stars="r.stars" :body="r.body" />
    <form v-if="auth.user" @submit.prevent="send">
      <div class="options">
        <PbChoice v-for="n in 5" :key="n" :selected="stars === n" @click="stars = n">{{ n }} ★</PbChoice>
      </div>
      <FormField
        label="Yorumun"
        v-model="text"
        :error="failed ? 'En az 4 karakter yaz.' : ''"
      /><PbButton outline>Yorumu kaydet</PbButton>
    </form>
    <button v-else class="under" @click="ui.open('login')">
      Yorum yapmak için giriş yap
    </button></SectionFold
  >
</template>
