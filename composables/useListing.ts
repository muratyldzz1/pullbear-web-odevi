import type { Filter, ProductPage } from '~/types'
export function useListing(fixed: Filter) {
  const route = useRoute(),
    baseURL = useRuntimeConfig().public.apiBase
  const filter = computed<Filter>(() => {
    const query: Filter = {}
    for (const k of [
      'min',
      'max',
      'sale',
      'material',
      'size',
      'sort',
      'page',
      'color',
      'brand',
      'q',
      'gender',
      'category',
    ] as const) {
      const value = route.query[k]
      if (typeof value === 'string' && value) query[k] = value
    }
    return { ...query, ...fixed }
  })
  return useAsyncData(
    'grid:' + route.path,
    () =>
      $fetch<ProductPage>(route.path === '/arama' ? '/search' : '/products', {
        baseURL,
        query: filter.value,
      }),
    { watch: [filter] },
  )
}
