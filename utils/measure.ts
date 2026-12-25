export function measurementRows(category: string, idx: number, body: boolean) {
  const i = Math.max(0, idx)
  const row = (label: string, cm: number) => ({ label, cm })
  if (category === 'ayakkabi') return [row('Ayak boyu', 22.5 + 0.65 * i)]
  if (['gozluk', 'saat', 'canta', 'aksesuar'].includes(category))
    return [row('Genişlik', category === 'canta' ? 32 : category === 'saat' ? 4 : 14)]
  const factor = body ? 2 : 1
  return ['jean', 'pantolon', 'denim', 'etek'].includes(category)
    ? [
        row('Bel', (32 + i * 2) * factor),
        row('Basen', (43 + i * 2) * factor),
        ...(body ? [] : [row('Boy', category === 'etek' ? 38 + i : 100 + i)]),
      ]
    : [
        row('Göğüs', (41 + i * 2.5) * factor),
        row('Bel', (33 + i * 2.5) * factor),
        ...(body ? [] : [row('Boy', 58 + i * 2)]),
      ]
}
