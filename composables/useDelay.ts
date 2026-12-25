export function useDelay(source: Ref<string>, delay = 220) {
  const value = ref(source.value)
  watch(source, (s, _old, cleanup) => {
    const timer = setTimeout(() => (value.value = s), delay)
    cleanup(() => clearTimeout(timer))
  })
  return value
}
