<script setup lang="ts">
const props = defineProps<{ mode: 'login' | 'register' | 'reset'; modal?: boolean }>()
const route = useRoute(),
  ui = useUiStore(),
  { $account } = useNuxtApp()
const name = ref(''),
  email = ref(''),
  password = ref(''),
  accepted = ref(false),
  submitted = ref(false),
  error = ref(''),
  info = ref(''),
  busy = ref(false)
const register = props.mode === 'register',
  reset = props.mode === 'reset'
const offline = $account.offline
const auth = useAuthStore()
const next = computed(() =>
  typeof route.query.sonra === 'string' && /^\/(hesabim|odeme)(\/|$)/.test(route.query.sonra)
    ? route.query.sonra
    : '/hesabim',
)
async function submit() {
  if (!auth.ready || busy.value) return
  submitted.value = true
  error.value = ''
  info.value = ''
  if (
    !emailOK(email.value) ||
    (!reset && password.value.length < 8) ||
    (register && (!fullName(name.value) || !accepted.value))
  )
    return
  busy.value = true
  try {
    if (reset) {
      await $account.reset(email.value)
      info.value = offline
        ? 'Yerel hesaplar ortak örnek parolayı kullanır. Demo1234'
        : 'Adres kayıtlıysa sıfırlama bağlantısı gönderildi.'
      return
    }
    await $account.enter(
      email.value.trim().toLowerCase(),
      password.value,
      register ? name.value.trim() : '',
    )
    if (!props.modal) await navigateTo(next.value)
  } catch (e) {
    error.value =
      offline && e instanceof Error
        ? e.message
        : 'İşlem tamamlanamadı. Bilgilerini ve bağlantıyı kontrol et.'
  } finally {
    busy.value = false
  }
}
function demo() {
  email.value = 'demo@example.com'
  password.value = 'Demo1234'
  submit()
}
</script>
<template>
  <form novalidate class="form" @submit.prevent="submit">
    <p class="hint">
      Ders demosu · Gerçek hesap bilgisi kullanma.
      <span v-if="offline">Yerel örnek parola <b>Demo1234</b></span>
      <span v-else-if="$account.emulator">Firebase emülatörü</span>
      <span v-else>Bu hesap, ders projesinin Firebase veritabanına bağlıdır.</span>
    </p>
    <FormField
      v-if="register"
      label="Ad ve soyad"
      v-model="name"
      :error="submitted && !fullName(name) ? 'Adını ve soyadını gir.' : ''"
    />
    <FormField
      label="E-posta"
      type="email"
      autocomplete="off"
      v-model="email"
      :error="submitted && !emailOK(email) ? 'Geçerli bir e-posta gir.' : ''"
    />
    <FormField
      v-if="!reset"
      label="Şifre"
      type="password"
      autocomplete="off"
      v-model="password"
      :error="submitted && password.length < 8 ? 'En az 8 karakter gir.' : ''"
    />
    <template v-if="register"
      ><FormAgree v-model="accepted">Kullanım koşullarını okudum.</FormAgree
      ><PbError v-if="submitted && !accepted" message="Koşulları onayla."
    /></template>
    <PbError :message="error" />
    <p v-if="info" role="status">{{ info }}</p>
    <PbButton :disabled="busy || !auth.ready">{{
      busy ? 'Bekle…' : register ? 'Hesap oluştur' : reset ? 'Şifremi sıfırla' : 'Giriş yap'
    }}</PbButton>
    <template v-if="mode === 'login'"
      ><button v-if="offline" class="under" type="button" @click="demo">Örnek hesapla giriş yap</button
      ><PbLink to="/sifremi-unuttum">Şifremi unuttum</PbLink
      ><NuxtLink class="btn outline" :to="{ path: '/kayit', query: route.query }" @click="ui.open('')"
        >Hesap oluştur</NuxtLink
      ></template
    ><PbLink v-else to="/giris">Giriş yap</PbLink>
  </form>
</template>
