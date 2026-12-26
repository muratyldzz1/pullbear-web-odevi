<script setup lang="ts">
const props = defineProps<{ mode: 'login' | 'register' | 'reset'; modal?: boolean }>()
const route = useRoute(),
  ui = useUiStore(),
  { $account } = useNuxtApp()
const cart = useCartStore()
const remembered = useState('form-email', () => '')
const show = ref(false)
function carry() {
  remembered.value = email.value.trim()
  ui.open('')
}
function guest() {
  cart.startGuest()
  return navigateTo('/odeme/adres')
}
const name = ref(''),
  email = ref(remembered.value),
  password = ref(''),
  accepted = ref(false),
  submitted = ref(false),
  error = ref(''),
  info = ref(''),
  busy = ref(false)
remembered.value = ''
const rules = computed(() => passwordRules(password.value))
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
    (register && (!fullName(name.value) || !accepted.value || rules.value.some((r) => !r.ok)))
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
    <template v-if="reset && info"
      ><p role="status">{{ info }}</p>
      <button type="button" class="under" @click="info = ''">Başka bir adres dene</button></template
    >
    <template v-else
      ><p v-if="reset">
        Hesabının e-posta adresini gir. Sıfırlama bağlantısını gelen kutunda kontrol et.
      </p>
      <FormField
        v-if="register"
        placeholder="Ad ve soyad*"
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
      <div v-if="!reset && passwordStep" class="password-field">
        <FormField
          label="Şifre"
          :type="show ? 'text' : 'password'"
          placeholder="Şifre*"
          autocomplete="off"
          v-model="password"
          :error="submitted && password.length < 8 ? 'En az 8 karakter gir.' : ''"
        />
        <button
          type="button"
          :aria-label="show ? 'Şifreyi gizle' : 'Şifreyi göster'"
          @click="show = !show"
        >
          <PbIcon :name="show ? 'EyeOff' : 'Eye'" />
        </button>
      </div>
      <ul v-if="register" class="rules">
        <li v-for="r in rules" :key="r.label" :class="{ error: submitted && !r.ok }">
          {{ r.ok ? '✓' : '○' }} {{ r.label }}
        </li>
      </ul>
      <template v-if="register"
        ><FormAgree v-model="accepted"
          ><NuxtLink to="/kosullar" target="_blank" class="terms">Kullanım koşullarını</NuxtLink>
          okudum.</FormAgree
        ><PbError v-if="submitted && !accepted" message="Koşulları onayla."
      /></template>
      <PbError :message="error" />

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
      }}</PbButton> </template
    ><button
      type="button"
      class="under guest-entry"
      v-if="!modal && mode === 'login' && next.startsWith('/odeme/') && cart.items.length"
      @click="guest"
    >
      Misafir olarak devam et
    </button>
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
      ><button v-if="offline || $account.emulator" class="under" type="button" :disabled="busy || !auth.ready" @click="demo">Örnek hesapla giriş yap</button
      ><NuxtLink class="under" :to="{ path: '/sifremi-unuttum', query: route.query }" @click="carry"
        >Şifremi unuttum</NuxtLink
      ><NuxtLink class="btn outline" :to="{ path: '/kayit', query: route.query }" @click="carry"
        >Hesap oluştur</NuxtLink
      ></template
    ><NuxtLink v-else class="under" :to="{ path: '/giris', query: route.query }" @click="carry"
      >Giriş yap</NuxtLink
    >
  </form>
</template>

<style scoped>
.password-field {
  position: relative;
}
.password-field button {
  position: absolute;
  right: 4px;
  top: 7px;
  padding: 8px;
}
.password-field :deep(input) {
  padding-right: 42px;
}
.rules {
  padding: 0;
  list-style: none;
  font-size: 13px;
  line-height: 1.8;
}
.terms {
  text-decoration: underline;
}
.form .guest-entry {
  margin-left: 0;
}
</style>
