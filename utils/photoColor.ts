// Dosya bu tarayıcıda kalır. Beyaz fonun etkisini azaltmak için ortadaki alanı örnekle.
const palette: [string, number, number, number][] = [
  ['Siyah', 23, 23, 24], ['Gri', 139, 139, 139], ['Beyaz', 242, 242, 240],
  ['Bej', 217, 193, 165], ['Kahverengi', 110, 67, 39], ['Kırmızı', 210, 32, 39],
  ['Bordo', 113, 18, 46], ['Pembe', 232, 156, 185], ['Mor', 126, 60, 145],
  ['Lacivert', 30, 42, 85], ['Mavi', 52, 122, 203], ['Yeşil', 54, 135, 66],
]
export async function photoColor(file: File) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 10 * 1024 * 1024)
    throw new Error('Geçersiz dosya')
  const bitmap = await createImageBitmap(file)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 32
  const ctx = canvas.getContext('2d')
  try {
    if (!ctx) throw new Error('Görüntü okunamadı')
    ctx.drawImage(bitmap, 0, 0, 32, 32)
  } finally {
    bitmap.close()
  }
  const pixels = ctx.getImageData(6, 4, 20, 24).data
  const votes = palette.map(() => 0)
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] < 100) continue
    let best = Infinity, index = 0
    for (const [k, [, r, g, b]] of palette.entries()) {
      const distance = (pixels[i] - r) ** 2 + (pixels[i+1] - g) ** 2 + (pixels[i+2] - b) ** 2
      if (distance < best) {
        best = distance
        index = k
      }
    }
    votes[index] += palette[index][0] === 'Beyaz' ? 0.25 : 1
  }
  const top = Math.max(...votes)
  if (!top) throw new Error('Renk bulunamadı')
  return palette[votes.indexOf(top)][0]
}
