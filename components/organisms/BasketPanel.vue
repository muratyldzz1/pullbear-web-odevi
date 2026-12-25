<script setup lang="ts">
import type { CartItem } from '~/types'
defineProps<{ page?: boolean; editing?: boolean }>()
const fav = useFavoritesStore(),
  cart = useCartStore()
const fieldId = useId(),
  titleId = useId()
const couponDialog = ref<HTMLDialogElement>(),
  code = ref(''),
  invalid = ref(false)
function move(row: CartItem) {
  if (!fav.has(row.product)) fav.toggle(row.product)
  cart.change(row, 0)
}
function openCoupon() {
  code.value = cart.coupon ? 'DERS15' : ''
  invalid.value = false
  couponDialog.value?.showModal()
}
function apply() {
  invalid.value = !cart.coupon && code.value.trim().toUpperCase() !== 'DERS15'
  if (invalid.value) return
  cart.coupon = !cart.coupon
  couponDialog.value?.close()
}
</script>
<template>
  <div>
    <BasketLine
      v-for="row in cart.items"
      :key="lineKey(row)"
      :line="row"
      @change="cart.change(row, $event)"
      :editing="editing"
      :page="page"
      :liked="fav.has(row.product)"
      @favorite="fav.toggle(row.product)"
      @resize="cart.resize(row, $event)"
      @move="move(row)"
    />
    <button class="coupon-link between wide" @click="openCoupon">
      {{ cart.coupon ? 'DERS15 · %15 indirim' : 'Kampanya kodunuz var mı?'
      }}<PbIcon name="ChevronRight" />
    </button>
    <dialog
      class="coupon-dialog"
      ref="couponDialog"
      :aria-labelledby="titleId"
      @click.self="couponDialog?.close()"
    >
      <section>
        <div class="row">
          <button aria-label="Geri dön" @click="couponDialog?.close()">
            <PbIcon name="ArrowLeft" :size="20" />
          </button>
          <h2 :id="titleId">Mevcut kampanyalar</h2>
        </div>
        <form @submit.prevent="apply">
          <label :for="fieldId">Kampanya kodu</label>
          <div class="row">
            <input
              :id="fieldId"
              v-model="code"
              :readonly="cart.coupon"
              @input="invalid = false"
              autocomplete="off"
            /><button :disabled="!code.trim()">{{ cart.coupon ? 'Kaldır' : 'Ekle' }}</button>
          </div>
          <PbError v-if="invalid" message="Kodu kontrol et." />
          <p class="muted">
            Örnek DERS15 kodu bu alışverişte adet indiriminin yerine %15 indirim sağlar.
          </p>
        </form>
      </section>
    </dialog>
  </div>
</template>
<style scoped>
.coupon-link {
  border-block: 1px solid var(--line);
  padding: 17px 0;
  font-size: 13px;
}
.coupon-dialog {
  margin: 15px 0 15px auto;
  width: 375px;
  max-width: 100%;
  height: calc(100dvh - 22px);
  max-height: none;
  border: 1px solid #111;
  padding: 0;
  font-size: 13px;
}
.coupon-dialog::backdrop {
  background: #0003;
}
.coupon-dialog section > .row {
  border-bottom: 1px solid var(--line);
  padding: 16px;
}
.coupon-dialog h2 {
  margin: 0 auto;
  padding-right: 22px;
  font-size: 14px;
}
.coupon-dialog form {
  padding: 38px 16px;
}
.coupon-dialog form .row {
  border: 1px solid #111;
  margin-top: 16px;
  padding: 0 14px;
}
.coupon-dialog input {
  height: 46px;
  min-width: 0;
  flex: 1;
}
.coupon-dialog label {
  font-weight: bold;
}
@media (max-width: 550px) {
  .coupon-dialog {
    margin: 0;
    height: 100dvh;
    width: 100%;
  }
}
</style>
