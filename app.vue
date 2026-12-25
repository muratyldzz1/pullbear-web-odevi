<script setup lang="ts">
const ui = useUiStore(),
  catalog = useCatalogStore(),
  auth = useAuthStore(),
  route = useRoute()
await callOnce('catalog', () => catalog.load())
watch(
  () => route.fullPath,
  () => {
    ui.open('')
  },
)
const packed = useRuntimeConfig().public.reference === 'local'
watch(
  () => route.query.gender,
  (gender) => {
    if (packed && (gender === 'kadin' || gender === 'erkek')) ui.gender = gender
  },
  { immediate: true },
)
useHead({
  htmlAttrs: { class: packed ? 'tr-store' : undefined },
  link: packed ? [{ rel: 'stylesheet', href: '/yerel/type.css' }] : [],
  bodyAttrs: {
    class: () =>
      [ui.large ? 'large' : '', ui.contrast ? 'contrast' : '', ui.panel ? 'locked' : ''].join(' '),
  },
})
const showTools = ref(true)
</script>
<template>
  <div>
    <NuxtLoadingIndicator color="#222" /><a href="#content" class="skip">İçeriğe geç</a
    ><NuxtLayout><NuxtPage /></NuxtLayout>
    <ClientOnly
      ><PanelHost />
      <div v-if="ui.notice || auth.issue" class="toast" role="status">{{ auth.issue || ui.notice }}</div>
      <div v-if="!ui.panel && showTools" class="tools">
        <button aria-label="Erişilebilirlik" @click="ui.open('access')">
          <PbIcon name="Accessibility" /></button
        ><button aria-label="Gizle" @click="showTools = false">
          <PbIcon name="X" :size="13" />
        </button></div
    ></ClientOnly>
  </div>
</template>
