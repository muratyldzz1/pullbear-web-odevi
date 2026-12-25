import type { Product, Filter, ProductPage } from '../types/index'
import { normalizeSearch as normalize } from '../utils/search'
export function list(products: Product[], params: Filter): ProductPage {
  const { gender, category, q = '', color, brand, sort, size, campaign } = params
  const words = normalize(q).split(/\s+/)
  const categories = new Set<string>()
  const items = products.filter((p) => {
    const title = normalize([p.name, p.color, p.brand, p.category, p.gender, p.fabric, ...(p.tags || [])].join(' '))
    const match =
      (!params.min || p.price >= Number(params.min)) &&
      (!params.max || p.price <= Number(params.max)) &&
      (params.sale !== '1' || p.before > p.price) &&
      (!params.material || normalize(p.fabric).includes(normalize(params.material))) &&
      (!gender || gender === p.gender) &&
      (!size || p.sizes.includes(size)) &&
      (!brand || p.brand === brand) &&
      (!color || p.color === color) &&
      words.every((w) => title.includes(w)) &&
      (!campaign ||
        campaign === 'karistir' ||
        (campaign === 'indirim' ? p.before > 0 : p.collection === campaign))
    if (match) categories.add(p.category)
    return match && (!category || category === p.category)
  })
  if (sort === 'asc' || sort === 'desc')
    items.sort((a, b) => (a.price - b.price) * (sort === 'asc' ? 1 : -1))
  else if (brand === 'stwd') {
    const rank = (item: Product) =>
      Number(/\bstwd\b/i.test(item.name)) * 2 + Number(item.gender === 'erkek')
    items.sort((a, b) => rank(b) - rank(a))
  }
  const limit = Math.max(1, Math.min(48, Math.floor(Number(params.limit)) || 16))
  const pages = Math.ceil(items.length / limit)
  const page = Math.max(1, Math.min(pages, Math.floor(Number(params.page)) || 1))
  return {
    availableCategories: [...categories],
    items: items.slice((page - 1) * limit, page * limit),
    total: items.length,
    pages,
    page,
  }
}
