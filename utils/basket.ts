import type { CartItem } from '~/types'
export const lineKey = (row: CartItem) => row.product.id + '-' + row.size
export function mergeLines(current: CartItem[], additions: CartItem[]) {
  const map = new Map<string, CartItem>()
  for (const line of [...current, ...additions]) {
    const key = lineKey(line)
    map.set(key, { ...line, qty: Math.min(9, line.qty + (map.get(key)?.qty ?? 0)) })
  }
  return [...map.values()]
}
export function totals(lines: CartItem[], coupon = false) {
  const count = lines.reduce((n, r) => n + r.qty, 0)
  const sum = lines.reduce((n, r) => n + r.product.price * r.qty, 0)
  const discount =
    Math.round(sum * (coupon ? 0.15 : count >= 3 ? 0.1 : count === 2 ? 0.05 : 0) * 100) / 100
  return { count, sum, discount, net: Math.round((sum - discount) * 100) / 100 }
}
