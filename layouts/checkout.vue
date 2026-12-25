<script setup lang="ts">
defineOptions({ inheritAttrs: true })
</script>
<template>
  <main id="content" class="checkout-flow">
    <section class="order-left"><CheckoutSteps /><slot /></section>
    <CheckoutSummary />
  </main>
</template>
<style>
.checkout-flow {
  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(340px, 30vw, 445px);
  font-size: 13px;
}
.order-left {
  padding: 0 5vw 54px;
  min-width: 0;
}
.checkout-flow :is(.title, h2) {
  font-size: 15px;
  font-weight: 650;
  letter-spacing: 0;
  margin-bottom: 23px;
}
.checkout-flow .summary {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  height: 100dvh;
  border: 0;
  border-left: 1px solid #999;
  padding: 32px 24px 20px;
}
.checkout-flow .summary h2 {
  font-size: 13px;
  margin-bottom: 16px;
}
.order-list {
  flex: 1;
  overflow: auto;
}
.order-list .basket-line {
  border: 0;
  margin: 0 0 10px;
}
.order-list .thumb {
  width: 100px;
}
.checkout-flow .summary p {
  margin: 5px 0;
}
.checkout-flow .summary .bold {
  font-size: 15px;
}
.checkout-flow .summary hr {
  margin: 12px 0;
}
.checkout-flow .summary .muted {
  font-size: 11px;
}
.checkout-flow .btn {
  max-width: 370px;
  margin: 26px 0 0 auto;
  min-height: 40px;
}
.checkout-flow .text-input {
  height: 48px;
  border: 1px solid #222;
  padding: 12px;
}
.order-left .field {
  margin: 0;
}
.order-left .label {
  display: block;
  margin-bottom: 6px;
}
.order-left .address {
  margin: 0 0 16px;
}
.order-left .address.selected {
  border-color: #111;
}
.order-left .options {
  gap: 12px;
}
.order-left .choice {
  border: 1px solid var(--line);
  padding: 20px;
  flex: 1;
}
.order-left .choice[aria-pressed='true'] {
  border-color: #111;
}
@media (max-width: 860px) {
  .checkout-flow {
    display: flex;
    flex-direction: column;
  }
  .checkout-flow .summary {
    position: static;
    height: auto;
    border: none;
    border-top: 1px solid var(--line);
    align-self: stretch;
    padding: 24px 5vw;
  }
  .checkout-flow .btn {
    max-width: none;
  }
  .order-left {
    padding-bottom: 30px;
  }
}
</style>
