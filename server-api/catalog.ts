import type { Product, Filter, ProductPage } from '../types/index'
export function normalize(text: string) {
  return text
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('ı', 'i')
    .trim()
}
export function list(products: Product[], params: Filter): ProductPage {
  const { gender, category, q = '', color, brand, sort, size, campaign } = params
  const words = normalize(q).split(/\s+/)
  const items = products.filter((p) => {
    const title = normalize([p.name, p.color, p.brand, p.category, p.gender, p.fabric].join(' '))
    return (
      (!gender || gender === p.gender) &&
      (!category || category === p.category) &&
      (!size || p.sizes.includes(size)) &&
      (!brand || p.brand === brand) &&
      (!color || p.color === color) &&
      words.every((w) => title.includes(w)) &&
      (!campaign ||
        campaign === 'karistir' ||
        (campaign === 'indirim' ? p.before > 0 : p.collection === campaign))
    )
  })
  if (sort === 'asc' || sort === 'desc')
    items.sort((a, b) => (a.price - b.price) * (sort === 'asc' ? 1 : -1))
  const limit = Math.max(1, Math.min(48, Math.floor(Number(params.limit)) || 16))
  const pages = Math.ceil(items.length / limit)
  const page = Math.max(1, Math.min(pages, Math.floor(Number(params.page)) || 1))
  return { items: items.slice((page - 1) * limit, page * limit), total: items.length, pages, page }
}
