export function useMeta(
  title: MaybeRefOrGetter<string>,
  description = 'Kadın ve erkek koleksiyonları, sezon ürünleri ve mağaza bilgileri.',
  image?: MaybeRefOrGetter<string | undefined>,
) {
  const config = useRuntimeConfig().public,
    route = useRoute()
  const label = () => toValue(title) + ' | PULL&BEAR Türkiye'
  useSeoMeta({
    title: label,
    description,
    ogTitle: label,
    ogDescription: description,
    ogType: 'website',
    ogImage: () => config.siteUrl + (toValue(image) || '/img/hero0.webp'),
    ogUrl: () => config.siteUrl + route.path,
    robots: 'noindex, nofollow',
  })
}
