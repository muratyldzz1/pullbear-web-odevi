<script setup lang="ts">
import type { Address } from '~/types'
defineProps<{ address: Address; selected?: boolean; checkout?: boolean }>()
defineEmits<{ edit: []; remove: []; choose: [] }>()
</script>
<template>
  <div class="address" :class="{ selected }">
    <button v-if="checkout" class="between wide" :aria-pressed="!!selected" @click="$emit('choose')">
      <b>{{ address.title }}</b
      ><PbIcon v-if="selected" name="Check" /><span v-else>Seç</span></button
    ><b v-else>{{ address.title }}</b>
    <p>{{ address.name }} · {{ address.phone }}</p>
    <p>{{ address.line }}<br />{{ address.district }} / {{ address.city }}</p>
    <button class="under" @click="$emit('edit')">Düzenle</button>
    <button v-if="!checkout" class="under" @click="$emit('remove')">Sil</button>
  </div>
</template>
