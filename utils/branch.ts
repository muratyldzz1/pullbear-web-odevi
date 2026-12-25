import type { Branch, Product } from '../types'
import { normalizeSearch } from './search'
export function branchSlug(b: Branch) {
  return normalizeSearch(b.name).replace(/\s+/g, '-')
}
export function demoStock(branchIndex: number, item: Product, size: string) {
  return (
    branchIndex >= 0 &&
    item.sizes.includes(size) &&
    (branchIndex + item.sizes.indexOf(size) + Number(item.id)) % 3 !== 0
  )
}
export function branchWeek(now = new Date()) {
  const date = new Date(now.getTime() + 3 * 60 * 60 * 1000)
  const day = new Intl.DateTimeFormat('tr-TR', {
    timeZone: 'UTC',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
  return Array.from({ length: 7 }, (_, i) => day.format(new Date(date.getTime() + 86400000 * i)))
}
