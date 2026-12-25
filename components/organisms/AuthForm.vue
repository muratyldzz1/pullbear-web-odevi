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
const passwordStep = ref(props.mode !== 'login' || !!props.modal)
const provider = ref('')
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
  if (!passwordStep.value && emailOK(email.value)) {
    passwordStep.value = true
    submitted.value = false
    return
  }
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
  passwordStep.value = true
  email.value = 'demo@example.com'
  password.value = 'Demo1234'
  submit()
}
</script>
<template>
  <form novalidate class="form" @submit.prevent="submit">
    <FormField
      v-if="register"
      label="Ad ve soyad"
      v-model="name"
      :error="submitted && !fullName(name) ? 'Adını ve soyadını gir.' : ''"
    />
    <FormField
      label="E-posta"
      type="email"
      placeholder="E-posta*"
      autocomplete="off"
      v-model="email"
      :error="submitted && !emailOK(email) ? 'Geçerli bir e-posta gir.' : ''"
    />
    <FormField
      v-if="!reset && passwordStep"
      label="Şifre"
      type="password"
      placeholder="Şifre*"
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
      busy
        ? 'Bekle…'
        : !passwordStep
          ? 'Devam et'
          : register
            ? 'Hesap oluştur'
            : reset
              ? 'Şifremi sıfırla'
              : 'Giriş yap'
    }}</PbButton>
    <p class="hint">
      Ders demosu · Gerçek mağaza bilgisi kullanma.
      <span v-if="offline">Yerel örnek parola <b>Demo1234</b></span
      ><span v-else>{{ $account.emulator ? 'Firebase emülatörü' : 'Firebase ders hesabı' }}</span>
    </p>
    <div class="providers" v-if="!passwordStep">
      <h2>Diğer giriş yöntemleri</h2>
      <p>
        Bu seçenekler görsel önizlemedir. Ödev hesabın için e-posta ile devam et.
        <PbLink to="/gizlilik">Gizlilik politikası</PbLink>
      </p>
      <PbButton
        v-for="p in ['QR', 'Apple', 'Google', 'Facebook']"
        type="button"
        :key="p"
        outline
        @click="provider = p"
        >{{ p }} ile devam et</PbButton
      >
      <p v-if="provider" role="status">{{ provider }} ile gerçek giriş bu eğitim sürümünde kapalı.</p>
    </div>
    <template v-if="mode === 'login'"
      ><button v-if="offline" class="under" type="button" @click="demo">Örnek hesapla giriş yap</button
      ><PbLink to="/sifremi-unuttum">Şifremi unuttum</PbLink
      ><NuxtLink class="btn outline" :to="{ path: '/kayit', query: route.query }" @click="ui.open('')"
        >Hesap oluştur</NuxtLink
      ></template
    ><PbLink v-else to="/giris">Giriş yap</PbLink>
  </form>
</template>
