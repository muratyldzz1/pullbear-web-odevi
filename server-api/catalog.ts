import type { Product, Filter, ProductPage } from '../types/index'
import { normalizeSearch as normalize } from '../utils/search'
// Kampanya kapakları yerine tek ürün çekimleri. Sıralama yalnız boş aramada kullanılır.
const displayOrder = new Map(
  [
    '11102940116', '14175840040', '11273840195', '3722376800', '7720387710', '11411840116',
    '14029940100', '14028940040', '14147940009', '11426840116', '14122941020', '0100323198',
    '12005840040', '15003841040', '12004840040', '15070640040', '7005504700', '12206840001',
    '12212640040', '15002840040', '15901940002', '15078840100', '7007510620', '7007500409',
  ].map((ref, pos) => [ref, pos]),
)
function priority(item: Product) {
  return displayOrder.get(item.reference || '') ??
    (item.images[0]?.startsWith('/img/p') ? displayOrder.size : displayOrder.size + 1)
}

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
  else if (params.suggestions === '1' && !q.trim())
    items.sort((a, b) => priority(a) - priority(b))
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
