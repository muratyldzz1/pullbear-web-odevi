export const emailOK = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
export const phoneOK = (phone: string) => /^(?:\+?90|0)?5\d{9}$/.test(phone.replace(/[\s()-]/g, ''))
export const fullName = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .every((w) => w.length >= 2) && name.trim().includes(' ')

export function passwordRules(text: string) {
  return [
    { label: 'En az 8 karakter', ok: text.length >= 8 },
    { label: 'Büyük ve küçük harf', ok: /[a-zçğıöşü]/.test(text) && /[A-ZÇĞİÖŞÜ]/.test(text) },
    { label: 'Bir rakam', ok: /\d/.test(text) },
  ]
}
