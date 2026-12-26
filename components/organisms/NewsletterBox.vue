<script setup lang="ts">
const email = ref('')
const women = ref(false)
const men = ref(false)
const accepted = ref(false)
const saved = ref(false)
const error = ref('')
const cancel = ref(false)
const expanded = ref(false)
const conditions = ref(false)
const day = ref('')
const month = ref('')
onMounted(() => {
  try {
    saved.value = localStorage.getItem('pb-newsletter') === 'on'
  } catch {
    error.value = 'Tarayıcı kayıt tercihlerini okuyamadı.'
  }
})
function submit() {
  error.value = ''
  expanded.value = true
  if (!cancel.value) {
    if (!emailOK(email.value.trim()) || !(women.value || men.value) || !accepted.value) {
      error.value = 'Örnek e-posta girip koleksiyon ve izin seçimini tamamla.'
      return
    }
    if (day.value || month.value) {
      const d = Number(day.value)
      const m = Number(month.value)
      const date = new Date(2000, m - 1, d)
      if (
        !/^\d{1,2}$/.test(day.value) ||
        !/^\d{1,2}$/.test(month.value) ||
        date.getMonth() !== m - 1 ||
        date.getDate() !== d
      ) {
        error.value = 'Geçerli bir gün ve ay gir veya iki alanı da boş bırak.'
        return
      }
    }
  }
  try {
    if (cancel.value) localStorage.removeItem('pb-newsletter')
    else localStorage.setItem('pb-newsletter', 'on')
  } catch {
    error.value = 'Tarayıcı kayıt tercihini kaydedemedi.'
    return
  }
  saved.value = !cancel.value
  cancel.value = expanded.value = accepted.value = women.value = men.value = false
  email.value = day.value = month.value = ''
}
function toggleCancel() {
  cancel.value = !cancel.value
  error.value = ''
}
</script>
<template>
  <section class="mailing">
    <h2>İlk siparişinde %10 indirim</h2>
    <p>
      Yeni koleksiyonlardan, lansmanlardan ve indirimlerden haberdar olmak için bültenimize abone
      ol.
    </p>
    <form @submit.prevent="submit" novalidate>
      <p v-if="saved && !cancel" role="status">Örnek bülten kaydın hazır.</p>
      <template v-if="!cancel && !saved">
        <input
          v-model="email"
          type="email"
          aria-label="E-posta"
          placeholder="E-posta"
          @focus="expanded = true"
        />
        <div v-if="expanded" class="choices">
          <b>Hangi koleksiyonla ilgileniyorsun?</b>
          <div class="row">
            <FormAgree v-model="women">Kadın tasarımları</FormAgree>
            <FormAgree v-model="men">Erkek tasarımları</FormAgree>
          </div>
          <b>Doğum tarihin (isteğe bağlı)</b>
          <div class="row">
            <input
              v-model="day"
              inputmode="numeric"
              maxlength="2"
              placeholder="Gün"
              aria-label="Gün"
            />
            <input
              v-model="month"
              inputmode="numeric"
              maxlength="2"
              placeholder="Ay"
              aria-label="Ay"
            />
          </div>
          <FormAgree v-model="accepted">Örnek bülten kaydını onaylıyorum.</FormAgree>
        </div>
      </template>
      <PbError :message="error" />
      <PbButton v-if="cancel" outline>Abonelik tercihimi kaldır</PbButton>
      <PbButton v-else-if="!saved">İlgileniyorum</PbButton>
      <div class="links">
        <button
          type="button"
          class="under"
          @click="toggleCancel"
        >
          {{ cancel ? 'Geri dön' : 'Aboneliğimi iptal etmek istiyorum' }}
        </button>
        <button
          type="button"
          class="under"
          :aria-expanded="conditions"
          @click="conditions = !conditions"
        >
          Koşulları incele
        </button>
      </div>
      <p v-if="conditions">
        Bu ders örneğinde yalnızca abonelik tercihi bu cihazda saklanır. E-posta ve kupon
        gönderilmez. <PbLink to="/gizlilik">Gizlilik</PbLink>
      </p>
    </form>
  </section>
</template>
<style scoped>
.mailing {
  max-width: 376px;
  margin: 96px auto 52px;
  padding: 0 16px;
  text-align: center;
  font-size: 13px;
}
.mailing h2 {
  font-size: 22px;
  margin-bottom: 12px;
}
.mailing p {
  line-height: 17px;
  margin: 12px 0 24px;
}
.mailing input:not([type='checkbox']) {
  border: 1px solid;
  height: 40px;
  padding: 0 16px;
  width: 100%;
  min-width: 0;
}
.mailing .btn {
  margin: 34px 0 20px;
  min-height: 40px;
}
.choices {
  display: grid;
  margin-top: 24px;
  gap: 14px;
  text-align: left;
}
.choices .row {
  justify-content: space-between;
}
.links {
  display: flex;
  justify-content: center;
  gap: 0 14px;
  flex-wrap: wrap;
  font-size: 12px;
}
.links button {
  min-height: 28px;
}
</style>
