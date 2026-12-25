import type { Personal, Product, Profile } from '~/types'
export function sample(profile: Profile, product: Product): Personal {
  const address = {
    id: 'ev',
    title: 'Ev',
    name: profile.name,
    city: 'İstanbul',
    district: 'Kadıköy',
    line: 'Örnek Mahallesi, Deneme Sokak No. 1',
    phone: '05000000000',
  }
  return {
    profile,
    cart: [],
    favorites: [],
    addresses: [address],
    reviews: [],
    orders: [
      {
        id: 'PB10001',
        date: '2026-10-12',
        address,
        items: [{ product, size: product.sizes[0], qty: 1 }],
        shipping: 'Standart teslimat',
        status: 'Teslim edildi',
        fee: 0,
        total: product.price,
      },
    ],
  }
}
