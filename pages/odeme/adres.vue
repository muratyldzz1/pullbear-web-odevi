<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart'] })
useMeta('Teslimat adresi')
const cart = useCartStore(),
  catalog = useCatalogStore(),
  { address } = useCheckout()
const methods = [
  { label: 'Adrese teslim', icon: 'House', key: 'Standart teslimat' },
  { label: 'Mağaza', icon: 'Store', key: 'Mağazadan teslim' },
  { label: 'Teslimat noktası', icon: 'MapPin', key: 'Teslimat noktası' },
] as const
const search = ref(''),
  applied = ref(''),
  searched = ref(false)
const choices = computed(() =>
  (catalog.data?.stores || [])
    .map((b, i) =>
      [b.city, b.area, cart.shipping === 'Teslimat noktası' ? 'Teslim dolabı ' + (i + 1) : b.name].join(
        ' · ',
      ),
    )
    .filter((s) => normalizeSearch(s).includes(normalizeSearch(applied.value))),
)
function choose(key: string) {
  if ((!cart.collecting && key === methods[0].key) || key === cart.shipping) return
  cart.choose(key)
  search.value = applied.value = ''
  searched.value = false
}
function find() {
  applied.value = search.value.trim()
  searched.value = true
}
function proceed() {
  if (!cart.shipping) cart.choose(methods[0].key)
  navigateTo('/odeme/kargo')
}
</script>
<template>
  <section>
    <PbTitle>Nereye gönderiyoruz?</PbTitle>
    <div class="delivery-modes">
      <button
        v-for="(m, i) in methods"
        :key="m.key"
        :aria-pressed="i === 0 ? !cart.collecting : cart.shipping === m.key"
        @click="choose(m.key)"
      >
        <PbIcon :name="m.icon" :size="21" />{{ m.label }}
      </button>
    </div>
    <template v-if="cart.collecting">
      <p class="muted">
        Örnek {{ cart.shipping === methods[1].key ? 'mağaza' : 'teslimat noktası' }} seç. Tüm konumlar
        için arama alanını boş bırak.
      </p>
      <form @submit.prevent="find" class="location">
        <PbIcon name="Search" :size="20" /><input
          v-model="search"
          type="search"
          placeholder="Şehir, ilçe veya ad ile ara"
          aria-label="Teslim yeri ara"
        /><PbButton>Ara</PbButton>
      </form>
      <ContentState
        :busy="!catalog.data && !catalog.error"
        :failed="catalog.error"
        :empty="!choices.length"
        message="Bu aramaya uygun konum yok."
        @retry="catalog.load"
      >
        <div class="locations">
          <b v-if="!searched && !cart.pickup" class="center">En yakın teslim yerini bul.</b>
          <div v-else class="results">
            <button
              v-for="loc in choices"
              class="between wide"
              :key="loc"
              :aria-pressed="cart.pickup === loc"
              @click="cart.pickup = loc"
            >
              {{ loc }}<PbIcon v-if="cart.pickup === loc" name="Check" />
            </button>
          </div>
          <div class="map-sample">
            <PbIcon name="MapPin" :size="32" /><b>{{ cart.pickup || 'Türkiye' }}</b
            ><small>Örnek konum</small>
          </div>
        </div></ContentState
      >
    </template>
    <div v-else class="ship-address">
      <template v-if="cart.guestAddress">
        <h2>Kişisel bilgiler</h2>
        <div class="demo-fields">
          <label
            v-for="(v, k) in {
              Ad: 'Deniz',
              Soyadı: 'Örnek',
              'E-posta': 'demo@example.com',
              'E-posta doğrulama': 'demo@example.com',
              'Cep telefonu': cart.guestAddress.phone,
            }"
            :key="k"
            >{{ k }}<input class="text-input" :value="v" readonly aria-readonly="true"
          /></label>
        </div>
        <h2>Gönderi bilgileri</h2>
        <div class="demo-fields">
          <label
            v-for="(v, k) in {
              Adres: cart.guestAddress.line,
              İlçe: cart.guestAddress.district,
              Şehir: cart.guestAddress.city,
              Ülke: 'Türkiye',
            }"
            :key="k"
            >{{ k }}<input class="text-input" :value="v" readonly aria-readonly="true"
          /></label>
        </div>
        <p class="muted">
          Misafir demosu sabit örnek bilgilerle çalışır. Adres eklemek için
          <PbLink to="/giris?sonra=/odeme/adres">oturum aç</PbLink>.
        </p>
      </template>
      <template v-else
        ><h2>Teslimat adresi</h2>
        <AddressBook checkout
      /></template>
    </div>
    <template v-if="cart.collecting && !address"
      ><h2>Teslim alacak kişi</h2>
      <AddressBook checkout
    /></template>
    <PbButton :disabled="!address || (cart.collecting && !cart.pickup)" @click="proceed"
      >Kargoya devam et</PbButton
    >
  </section>
</template>
<style scoped>
.delivery-modes,
.demo-fields {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.delivery-modes button {
  display: flex;
  align-items: center;
  gap: 22px;
  border: 1px solid #ddd;
  text-align: left;
  padding: 22px;
  min-height: 106px;
  font-weight: 600;
}
.delivery-modes button[aria-pressed='true'],
.delivery-modes button:hover {
  border-color: #111;
}
.ship-address {
  margin-top: 60px;
}
.ship-address h2 {
  margin: 32px 0 15px;
}
.demo-fields {
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
.demo-fields input {
  margin-top: 5px;
}
.location {
  display: flex;
  align-items: center;
  gap: 16px;
  border: 1px solid var(--line);
  padding: 12px 12px 12px 24px;
}
.location input {
  flex: 1;
  min-width: 0;
}
.location .btn {
  width: 20%;
  margin: 0;
}
.locations {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  border: 1px solid var(--line);
  border-top: 0;
  margin-bottom: 26px;
}
.results {
  overflow: auto;
  max-height: 300px;
  align-self: start;
}
.results button {
  padding: 18px;
  text-align: left;
  border-bottom: 1px solid var(--line);
}
.results button[aria-pressed='true'] {
  background: #f3f3f3;
  font-weight: bold;
}
.map-sample {
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 10px;
  height: 300px;
  background:
    linear-gradient(26deg, transparent 45%, white 45% 47%, transparent 47%),
    linear-gradient(-34deg, transparent 35%, white 35% 37%, transparent 37%), #e6eeeb;
  text-align: center;
  padding: 20px;
}
@media (max-width: 1024px) {
  .delivery-modes button {
    padding: 10px;
    justify-content: center;
    flex-direction: column;
    text-align: center;
    gap: 12px;
    font-size: 12px;
  }
  .delivery-modes {
    gap: 6px;
  }
}
@media (max-width: 550px) {
  .demo-fields {
    grid-template-columns: 1fr;
  }
  .ship-address {
    margin-top: 30px;
  }
  .location {
    gap: 8px;
    padding: 10px;
  }
  .map-sample {
    height: 175px;
  }
  .locations {
    grid-template-columns: 1fr;
  }
  .locations > .center {
    padding: 20px;
  }
}
</style>
