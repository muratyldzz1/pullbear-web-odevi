export const emailOK = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
export const phoneOK = (phone: string) => /^(?:\+?90|0)?5\d{9}$/.test(phone.replace(/[\s()-]/g, ''))
export const fullName = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .every((w) => w.length >= 2) && name.trim().includes(' ')
