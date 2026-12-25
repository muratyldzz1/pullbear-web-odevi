import { it, expect } from 'vitest'
import { totals, mergeLines } from '../utils/basket'
import { passwordRules, phoneOK, fullName, emailOK } from '../utils/valid'
import type { Product } from '../types'
import all from '../server-api/data/products.json'
const line = { product: { ...all[0], price: 101 } as Product, qty: 1, size: 'M' }
it('aynı bedeni toplar ve farklı bedeni korur', () => {
  const cart = mergeLines([line], [line, { ...line, size: 'S' }])
  expect(cart).toHaveLength(2)
  expect(cart[0].qty).toBe(2)
  expect(totals(cart).net).toBe(272.7)
  expect(totals([line, line]).discount).toBe(10.1)
})
it('satır başına dokuz adet sınırını korur', () => {
  expect(mergeLines([line], [{ ...line, qty: 9 }])[0].qty).toBe(9)
})
it('geçersiz form girdilerini reddeder', () => {
  expect(phoneOK('123')).toBe(false)
  expect(phoneOK('0500 000 00 00')).toBe(true)
  expect(emailOK('test@')).toBe(false)
  expect(fullName('Örnek')).toBe(false)
})

it('demo kampanyası adet indirimini değiştirir, iki indirim birikmez', () => {
  expect(totals([line, line], true).net).toBe(171.7)
  expect(totals([], true).net).toBe(0)
})
it('kayıt kontrolünde uzunluk, rakam ve iki harf biçimi gerektirir', () => {
  for (const value of ['parola12', 'ABCDEFG2', 'Parolalar', 'DemO1'])
    expect(passwordRules(value).every((x) => x.ok)).toBe(false)
  expect(passwordRules('Örnek123').every((x) => x.ok)).toBe(true)
})
