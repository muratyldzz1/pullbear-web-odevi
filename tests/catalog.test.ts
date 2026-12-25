import { normalizeSearch } from '../utils/search'
import { expect, it } from 'vitest'
import { list } from '../server-api/catalog'
import products from '../server-api/data/products.json'
import type { Product } from '../types'
const items = products as Product[]
it('benzersiz kimlik, kategori ve marka alt sınırlarını korur', () => {
  expect(new Set(items.map((p) => p.id)).size).toBeGreaterThanOrEqual(100)
  expect(new Set(items.map((p) => p.brand)).size).toBeGreaterThanOrEqual(8)
  expect(new Set(items.map((p) => p.category)).size).toBeGreaterThanOrEqual(10)
})
it('Türkçe aramayı harf varyantlarından bağımsız yapar', () => {
  expect(list(items, { q: 'TISORT' }).total).toBeGreaterThan(0)
  expect(list(items, { q: 'TİŞÖRT' }).total).toBe(list(items, { q: 'tisort' }).total)
})
it('sırala, filtrele ve sonra sayfala', () => {
  const result = list(items, { gender: 'erkek', size: 'M', sort: 'asc', page: '2', limit: '4' })
  expect(result.items).toHaveLength(4)
  expect(result.items.every((p) => p.gender === 'erkek' && p.sizes.includes('M'))).toBe(true)
  expect(result.items[3].price).toBeGreaterThanOrEqual(result.items[0].price)
  expect(list(items, { brand: 'olmayan' }).total).toBe(0)
})

it('mağazaları ve yardım konularını Türkçe karakter yazmadan da bulur', () => {
  expect(normalizeSearch('İstanbul Kadıköy')).toContain(normalizeSearch('kadikoy'))
  expect(normalizeSearch('ÇANKAYA')).toBe('cankaya')
  expect(normalizeSearch('Şifremi unuttum')).toContain('sifremi')
})

it('ölçü tablosunda vücut çevresini ve tek beden seçeneklerini ayırır', async () => {
  const { measurementRows } = await import('../utils/measure')
  expect(measurementRows('etek', 1, true)[0].cm).toBe(68)
  expect(measurementRows('etek', 1, false)[0].cm).toBe(34)
  expect(measurementRows('canta', 0, false)).toHaveLength(1)
})

it('fiyat, kumaş ve kampanya filtrelerini sayfalamadan önce uygular', () => {
  const sale = list(items, { sale: '1', min: '100', max: '3000' })
  expect(sale.total).toBeGreaterThan(0)
  expect(sale.items.every((p) => p.price >= 100 && p.price <= 3000 && p.before > p.price)).toBe(true)
  expect(list(items, { material: 'denim' }).items.every((p) => p.fabric.includes('denim'))).toBe(true)
  expect(list(items, { max: '0' }).total).toBe(0)
})

it('marka sekmeleri sayfalama ve seçilen kategoriden bağımsız kalır', () => {
  const all = list(items, { brand: 'stwd', limit: '1' })
  const category = all.items[0].category
  const selected = list(items, { brand: 'stwd', category })
  expect(all.availableCategories.length).toBeGreaterThan(1)
  expect(selected.availableCategories).toEqual(all.availableCategories)
  expect(selected.items.every((p) => p.category === category && p.brand === 'stwd')).toBe(true)
})

it('STWD vitrininde koleksiyon ürününü öne alır, sıralama seçimine öncelik verir', () => {
  const base = { ...items[0], brand: 'stwd', gender: 'erkek' as const }
  const input = [
    { ...base, name: 'Basic', price: 100 },
    { ...base, name: 'STWD triko', price: 200 },
  ]
  expect(list(input, { brand: 'stwd', limit: '1' }).items[0].name).toBe('STWD triko')
  expect(list(input, { brand: 'stwd', sort: 'asc' }).items[0].price).toBe(100)
  expect(input[0].name).toBe('Basic')
})

it('İstanbul saatinde gece yarısını ve şube stoklarını tutarlı gösterir', async () => {
  const { branchWeek, branchSlug, demoStock } = await import('../utils/branch')
  const store = { name: 'İstinye', area: 'Sarıyer', city: 'İstanbul', hours: '10.00 – 22.00' }
  expect(branchSlug(store)).toBe('istinye')
  const dates = branchWeek(new Date('2026-12-31T21:01:00Z'))
  expect(dates[0]).toContain('1 Ocak')
  expect(new Set(dates).size).toBe(7)
  expect(demoStock(0, items[0], 'olmayan')).toBe(false)
  expect([0, 1, 2].filter((i) => demoStock(i, items[0], items[0].sizes[0]))).toHaveLength(2)
})
