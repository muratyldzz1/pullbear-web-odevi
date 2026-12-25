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
