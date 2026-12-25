<script setup lang="ts">
const email = ref(''),
  choice = ref(''),
  accepted = ref(false),
  saved = ref(false),
  error = ref(''),
  cancel = ref(false)
onMounted(() => (saved.value = localStorage.getItem('pb-newsletter') === 'on'))
function submit() {
  error.value = ''
  if (cancel.value) {
    localStorage.removeItem('pb-newsletter')
    saved.value = false
    cancel.value = false
    return
  }
  if (!emailOK(email.value) || !choice.value || !accepted.value) {
    error.value = 'Örnek e-posta girip koleksiyon ve izin seçimini tamamla.'
    return
  }
  localStorage.setItem('pb-newsletter', 'on')
  saved.value = true
  email.value = ''
}
</script>
<template>
  <section class="mailing">
    <h2>İlk sipariş için %10 indirim</h2>
    <p>Yeni koleksiyonları ve kampanyaları takip et.</p>
    <form @submit.prevent="submit" novalidate>
      <p v-if="saved && !cancel" role="status">Örnek bülten kaydın hazır.</p>
      <template v-if="!cancel && !saved">
        <FormField v-model="email" label="E-posta" type="email" placeholder="ornek@example.com" />
        <b>Hangi koleksiyonla ilgileniyorsun?</b>
        <div class="options">
          <PbChoice
            v-for="g in ['Kadın', 'Erkek', 'İkisi de']"
            :key="g"
            :selected="choice === g"
            @click="choice = g"
            >{{ g }}</PbChoice
          >
        </div>
        <FormAgree v-model="accepted">Örnek bülten kaydını onaylıyorum.</FormAgree>
        <PbError :message="error" />
        <PbButton>İlgileniyorum</PbButton></template
      >
      <PbButton v-if="cancel" outline>Abonelik tercihimi kaldır</PbButton>
      <button type="button" class="under" @click="cancel = !cancel">
        {{ cancel ? 'Geri dön' : 'Aboneliğimi iptal etmek istiyorum' }}
      </button>
      <SectionFold title="Koşulları incele"
        >Yalnızca kayıt tercihi bu cihazda saklanır. E-posta ve indirim kuponu gönderilmez. Sepet
        indirimi ayrıdır. <PbLink to="/gizlilik">Gizlilik</PbLink></SectionFold
      >
    </form>
  </section>
</template>
<style scoped>
.mailing {
  max-width: 460px;
  margin: 96px auto 72px;
  padding: 0 22px;
  text-align: center;
}
.mailing h2 {
  font-size: 22px;
  margin-bottom: 12px;
}
.mailing .options {
  justify-content: center;
}
.mailing .fold {
  margin-top: 22px;
  text-align: left;
}
</style>
