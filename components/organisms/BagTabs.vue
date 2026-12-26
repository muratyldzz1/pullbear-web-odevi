<script setup lang="ts">
import type { ProductPage } from '~/types'
const props = defineProps<{ page?: 'cart' | 'wish' }>()
const ui = useUiStore(),
  cart = useCartStore(),
  fav = useFavoritesStore(),
  auth = useAuthStore(),
  tab = ref(props.page === 'wish' ? 1 : 0),
  editing = ref(false)
const { groups, selected, name, warning, current, visible, save, toggle, discard } = useWishLists()
const action = ref<'' | 'new' | 'rename' | 'edit' | 'remove'>('')
const sheet = ref<HTMLDialogElement>()
function openSheet(mode: typeof action.value) {
  action.value = mode
  name.value = mode === 'rename' ? current.value?.name || '' : ''
  warning.value = ''
  nextTick(() => {
    sheet.value?.showModal()
    sheet.value?.querySelector('input')?.focus()
  })
}
function finish() {
  sheet.value?.close()
  action.value = ''
}
const { data, status, refresh } = useFetch<ProductPage>('/products', {
  baseURL: useRuntimeConfig().public.apiBase,
  query: computed(() => ({ gender: ui.gender, limit: 12, suggestions: '1' })),
  server: false,
})
const empty = computed(() => (tab.value ? !visible.value.length : !cart.items.length))
function switchTab(i: number) {
  if (props.page) return navigateTo(i ? '/favoriler' : '/sepet')
  tab.value = i
  editing.value = false
}
function moveToLogin() {
  finish()
  ui.open('login')
}
function removeList() {
  discard()
  finish()
}
</script>
<template>
  <div v-if="!page && ui.added" class="just-added">
    <h2>Sepete eklendi</h2>
    <BasketLine :line="ui.added" fixed />
    <div class="row">
      <NuxtLink class="btn outline" to="/odeme/adres" @click="ui.open('')">Şimdi satın al</NuxtLink
      ><PbButton @click="ui.added = undefined">Sepete git</PbButton>
    </div>
    <button class="under" @click="ui.open('')">Alışverişe devam et</button>
    <PbRule /><b>Bunu beğenebilirsin</b>
    <ProductPicks
      mode="cart" suggestions
      :items="(data?.items || []).filter((p) => p.id !== ui.added?.product.id)"
    />
  </div>
  <div v-else class="bag-tabs">
    <nav class="row sticky-bag">
      <button
        v-for="(label, i) in ['Sepet', 'İstek listesi']"
        :key="label"
        :aria-pressed="i === tab"
        @click="switchTab(i)"
      >
        {{ label }}{{ !i && cart.money.count ? ' (' + cart.money.count + ')' : '' }}
      </button>
      <button
        v-if="!tab"
        class="edit-bag"
        :disabled="empty"
        aria-label="Sepeti düzenle"
        :aria-pressed="editing"
        @click="editing = !editing"
      >
        <PbIcon :name="editing ? 'Check' : 'Pencil'" :size="17" />
      </button>
      <NuxtLink v-if="page" to="/kategori/yeni" aria-label="Alışverişe devam et"
        ><PbIcon name="X" :size="19" /></NuxtLink
      ><button v-else aria-label="Kapat" @click="ui.open('')"><PbIcon name="X" :size="19" /></button>
    </nav>
    <div v-if="tab" class="wish-head between">
      <select v-if="groups.length" v-model="selected" aria-label="İstek listesi seç">
        <option :value="-1">Favorilerim</option>
        <option v-for="(g, i) in groups" :key="g.name" :value="i">{{ g.name }}</option>
      </select>
      <b v-else>Favorilerim</b>
      <button class="wish-new" aria-label="Yeni liste oluştur" @click="openSheet('new')">
        <PbIcon name="Plus" :size="15" />
      </button>
    </div>
    <p v-if="warning && !action" role="alert">{{ warning }}</p>
    <section v-if="empty" class="empty-bag">
      <b>{{ tab ? 'Bu liste boş' : 'Sepetin boş' }}</b>
      <p>
        {{
          tab
            ? 'Beğendiğin ürünleri kalp simgesine dokunarak kaydet.'
            : 'Önerilerimizden bazılarını sepete atmaya ne dersin?'
        }}
      </p>
    </section>
    <section v-else-if="tab">
      <div v-for="p in visible" :key="p.id" class="suggest-line">
        <NuxtLink :to="'/urun/' + p.id"><PbImage :src="p.images[0]" :alt="p.name" /></NuxtLink
        ><span
          >{{ p.name }}<br /><PbPrice :price="p.price" /><br /><button
            class="under"
            @click="ui.preview(p)"
          >
            Beden seç
          </button></span
        ><FavoriteButton active @click="toggle(p)" />
      </div>
      <NuxtLink v-if="!page" class="btn" to="/favoriler">İstek listesini aç</NuxtLink>
    </section>
    <template v-else
      ><div v-if="editing" class="hint">
        Ürünü istek listene taşı veya sepetten çıkar.
        <button class="under" @click="editing = false">Bitti</button>
      </div>
      <BasketPanel :page="!!page" :editing="editing"
    /></template>
    <section class="bag-picks">
      <b>{{ empty ? 'Sana özel önerimiz' : 'Bunu beğenebilirsin' }}</b><ContentState
        :busy="status === 'pending'"
        :failed="status === 'error'"
        :empty="!data?.items.length"
        @retry="refresh()"
        ><ProductPicks
          :items="data?.items || []"
          suggestions
          :mode="tab ? 'favorites' : 'cart'"
          :saved="visible.map((p) => p.id)"
          @save="toggle"
      /></ContentState>
    </section>
    <div class="wish-foot" v-if="tab">
      <PbButton outline @click="openSheet('edit')">Listeyi düzenle</PbButton>
    </div>
    <div v-else-if="!empty" class="wish-foot pay-foot">
      <div class="between" v-if="cart.money.discount">
        <span>İndirim</span><PbPrice :price="-cart.money.discount" />
      </div>
      <div class="between">
        <span><b>Toplam</b> <small>KDV dahil</small></span
        ><b><PbPrice :price="cart.money.net" /></b>
      </div>
      <NuxtLink v-if="!page" class="under" to="/sepet" @click="ui.open('')">Sepeti görüntüle</NuxtLink>
      <NuxtLink class="btn" to="/odeme/adres" @click="ui.open('')">Siparişi işle</NuxtLink>
    </div>
    <dialog class="wish-sheet" ref="sheet" aria-label="İstek listesi işlemleri" @cancel.prevent="finish">
      <template v-if="!auth.user && action === 'new'">
        <h2>Yeni liste oluştur</h2>
        <p>Favorilerini farklı listelerde düzenlemek için hesabına gir veya kaydol.</p>
        <PbButton @click="moveToLogin">Hesabına gir</PbButton
        ><NuxtLink class="btn outline" to="/kayit" @click="finish">Hesap oluştur</NuxtLink>
      </template>
      <template v-else-if="action === 'remove'">
        <h2>Liste silinsin mi?</h2>
        <p>Ürünler Favorilerim içinde kalacak.</p>
        <PbButton @click="removeList">Listeyi sil</PbButton>
      </template>
      <template v-else-if="action === 'edit'">
        <h2>{{ current?.name || 'Favorilerim' }}</h2>
        <p v-if="!fav.items.length">Bir ürünü kaydetmek için kalp simgesini kullan.</p>
        <p v-else>
          {{
            current ? 'Bu liste için ürün seç.' : 'Ürünü tüm listelerden çıkarmak için kalbine dokun.'
          }}
        </p>
        <div v-for="p in fav.items" :key="p.id" class="between wish-edit">
          <span>{{ p.name }}</span><FavoriteButton
            :active="visible.some((x) => x.id === p.id)"
            @click="toggle(p)"
          />
        </div>
        <PbButton v-if="current" outline @click="openSheet('rename')">Adı değiştir</PbButton>
        <PbButton v-if="current" outline @click="openSheet('remove')">Listeyi sil</PbButton>
        <PbButton v-else outline @click="openSheet('new')">Yeni liste oluştur</PbButton>
      </template>
      <form v-else-if="action" @submit.prevent="save(action === 'rename') && finish()">
        <h2>{{ action === 'new' ? 'Yeni liste oluştur' : 'Adı değiştir' }}</h2>
        <p>Ek listeler bu cihazda saklanır.</p>
        <FormField v-model="name" label="Liste adı" :error="warning" /><PbButton>Kaydet</PbButton>
      </form>
      <button class="under" @click="finish">Geri dön</button>
    </dialog>
  </div>
</template>

<style scoped>
.just-added {
  padding: 25px 31px;
  font-size: 13px;
}
.just-added h2 {
  font-size: 15px;
  margin-bottom: 4px;
}
.just-added :deep(.basket-line .thumb) {
  width: 60px;
}
.just-added .btn {
  min-height: 32px;
  padding: 7px 3px;
  margin: 8px 0;
  font-size: 12px;
}
.just-added > .under {
  display: block;
  margin: 4px auto 32px;
  font-size: 12px;
}

.pay-foot {
  font-size: 13px;
  border-top: 1px solid #111;
  z-index: 2;
}
.pay-foot .between {
  margin-bottom: 10px;
}
.pay-foot .under {
  display: block;
  margin-bottom: 10px;
  font-size: 12px;
}
.pay-foot small {
  color: #666;
  margin-left: 6px;
}
.wish-head {
  padding: 13px 0;
  border-bottom: 1px solid var(--line);
  font-size: 13px;
}
.wish-head select {
  max-width: 80%;
  height: 34px;
  border: 0;
  padding: 0;
  font-weight: bold;
}
.wish-new {
  border-radius: 50%;
  border: 1px solid #333;
  display: grid;
  place-items: center;
  height: 27px;
  width: 27px;
}
.wish-foot {
  position: sticky;
  bottom: 0;
  background: white;
  margin: 0 -16px;
  padding: 16px;
  box-shadow: 0 -1px #ddd;
}
.wish-foot .btn {
  margin: 0;
  min-height: 40px;
}
.wish-sheet {
  padding: 26px 20px;
  margin: auto 16px 16px auto;
  max-height: 75dvh;
  width: 375px;
  max-width: 100%;
  border: 1px solid #222;
  text-align: center;
}
.wish-sheet::backdrop {
  background: #0004;
}
.wish-sheet p {
  margin: 15px 0;
}
.wish-sheet .under {
  margin: 18px 0 2px;
}
.wish-sheet form {
  text-align: left;
}
.wish-edit {
  padding: 8px 0;
  border-bottom: 1px solid #eee;
}
@media (max-width: 740px) {
  .wish-sheet {
    margin: auto 0 0;
    width: 100%;
  }
}
</style>
