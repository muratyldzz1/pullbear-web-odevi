import express, { type Request, type Response, type NextFunction } from 'express'
import cors from 'cors'
import { existsSync, readFileSync } from 'node:fs'
import type { Product, Catalog, Filter } from '../types/index'
import { list } from './catalog'
const read = <T>(path: string): T => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const data = read<Catalog>('./data/catalog.json')
const products = read<Product[]>('./data/products.json')
const galleries = new Map<string, string[]>()
const pack = '../public/yerel/selection.json'
const packed = existsSync(new URL(pack, import.meta.url))
const local = packed ? pack : '../../Karsilastirma/selection.json'
if (packed || (process.env.NUXT_PUBLIC_REFERENCE === '1' && existsSync(new URL(local, import.meta.url)))) {
  const selection = read<Product[]>(local)
  for (const item of selection) {
    if (item.category === 'etek' && item.sizes.includes('32')) item.sizes = ['XS', 'S', 'M', 'L', 'XL']
    item.images = [...new Set(item.images.map((path) => path.split('#')[0]))]
  }
  if (packed) {
    // The list uses editorial covers. Only the detail route needs every full-size photo.
    for (const item of selection) {
      if (item.gallery) galleries.set(item.id, item.gallery)
      delete item.gallery
      item.images = item.images.slice(0, 2)
    }
    for (const banner of data.banners)
      banner.image = banner.gender === 'kadin' ? '/yerel/woman.jpg' : '/yerel/man.jpg'
    data.categories = data.categories.filter(c => !['saat', 'gozluk'].includes(c.slug))
    data.categories.splice(
      -2, 0,
      { slug: 'triko', name: 'Triko' },
      { slug: 'sort', name: 'Şort' },
      { slug: 'ic-giyim', name: 'İç giyim | Çorap' },
      { slug: 'parfum', name: 'Parfüm' },
    )
  }
  products.splice(0, products.length, ...selection)
  data.categories.splice(
    -4,
    0,
    { slug: 'etek', name: 'Etekler' },
    { slug: 'aksesuar', name: 'Aksesuar' },
  )
}
export const app = express()
app.disable('x-powered-by')
app.use(cors({ origin: /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/ }))
app.get('/health', (_, res) => res.json({ ok: true }))
app.get('/catalog', (_, res) => res.json(data))
app.get('/categories', (_, res) => res.json(data.categories))
app.get('/brands', (_, res) => res.json(data.brands))
app.get('/campaigns', (_, res) => res.json(data.campaigns))
app.get('/banners', (_, res) => res.json(data.banners))
app.get('/stores', (_, res) => res.json(data.stores))
const missing = (res: Response) =>
  res.status(404).json({ code: 'NOT_FOUND', message: 'Kayıt bulunamadı' })
function query(req: Request): Filter {
  const params = Object.entries(req.query)
  if (params.some(([, value]) => typeof value !== 'string' || value.length > 120)) throw new RangeError()
  const filter: Filter = Object.fromEntries(params)
  for (const n of [filter.limit, filter.page])
    if (n !== undefined && !/^[1-9]\d{0,5}$/.test(n)) throw new RangeError()
  for (const n of [filter.min, filter.max])
    if (n !== undefined && !/^\d{1,5}$/.test(n)) throw new RangeError()
  if (filter.min && filter.max && Number(filter.min) > Number(filter.max)) throw new RangeError()
  if (filter.sort && !['asc', 'desc'].includes(filter.sort)) throw new RangeError()
  return filter
}
app.get('/products', (req, res) => res.json(list(products, query(req))))
app.get('/search', (req, res) => res.json(list(products, query(req))))
app.get('/suggestions', (req, res) => res.json(list(products, { ...query(req), limit: '5' }).items))
app.get('/products/:id', (req, res) => {
  const item = products.find((p) => p.id === req.params.id)
  if (!item) return missing(res)
  const gallery = galleries.get(item.id)
  if (gallery) return res.json({ ...item, images: gallery })
  if (
    process.env.NUXT_PUBLIC_REFERENCE === '1' &&
    item.images[0]?.match(/-d2\.jpg$/i) &&
    item.images.length > 1
  ) {
    return res.json({ ...item, images: [item.images[1], item.images[0], ...item.images.slice(2)] })
  }
  return res.json(item)
})
app.get('/products/:id/similar', (req, res) => {
  const item = products.find((p) => p.id === req.params.id)
  if (!item) return missing(res)
  return res.json(
    products
      .filter((p) => p.id !== item.id && p.gender === item.gender)
      .sort((a, b) => Number(b.category === item.category) - Number(a.category === item.category))
      .slice(0, 4),
  )
})
app.get('/brands/:slug', (req, res) => {
  const brand = data.brands.find((b) => b.slug === req.params.slug)
  return brand ? res.json(list(products, { ...query(req), brand: brand.slug })) : missing(res)
})
app.get('/campaigns/:slug', (req, res) => {
  const campaign = data.campaigns.find((c) => c.slug === req.params.slug)
  return campaign ? res.json(list(products, { ...query(req), campaign: campaign.slug })) : missing(res)
})
app.use((_, res) => {
  missing(res)
})
app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const invalid = error instanceof RangeError
  res.status(invalid ? 400 : 500).json({
    code: invalid ? 'BAD_QUERY' : 'SERVER_ERROR',
    message: invalid ? 'Geçersiz filtre' : 'Katalog yüklenemedi',
  })
})
