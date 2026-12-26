export type Gender = 'kadin' | 'erkek'
export interface Category {
  slug: string
  name: string
}
export interface Campaign extends Category {
  description: string
}
export interface Banner {
  gender: Gender
  image: string
  title: string
}
export interface Branch {
  city: string
  name: string
  area: string
  hours: string
}
export interface Product {
  id: string
  name: string
  gender: Gender
  category: string
  brand: string
  price: number
  before: number
  color: string
  sizes: string[]
  images: string[]
  reference?: string
  gallery?: string[]
  model?: string
  description?: string
  tags?: string[]
  styling?: boolean
  alternate?: { id: string; color: string; swatch: string }
  fabric: string
  collection: string
}
export interface ProductPage {
  availableCategories: string[]
  items: Product[]
  total: number
  pages: number
  page: number
}
export interface Filter {
  min?: string
  max?: string
  sale?: string
  material?: string
  sort?: string
  size?: string
  color?: string
  brand?: string
  category?: string
  q?: string
  gender?: string
  campaign?: string
  suggestions?: string
  page?: string
  limit?: string
}
export interface Catalog {
  categories: Category[]
  brands: Category[]
  campaigns: Campaign[]
  banners: Banner[]
  stores: Branch[]
}
export interface CartItem {
  product: Product
  size: string
  qty: number
}
export interface Address {
  id: string
  title: string
  name: string
  phone: string
  city: string
  district: string
  line: string
}
export interface Review {
  id: string
  product: Product
  stars: number
  body: string
}
export interface Order {
  id: string
  date: string
  items: CartItem[]
  address: Address
  pickup?: string
  shipping: string
  fee: number
  total: number
  status: string
}
export interface Profile {
  uid: string
  name: string
  email: string
}
export interface Personal {
  profile: Profile
  cart: CartItem[]
  favorites: Product[]
  addresses: Address[]
  orders: Order[]
  reviews: Review[]
}
export type Panel =
  | 'menu'
  | 'search'
  | 'login'
  | 'cart'
  | 'quick'
  | 'address'
  | 'filter'
  | 'consent'
  | 'preferences'
  | 'sizes'
  | 'shipping'
  | 'stores'
  | 'access'
  | 'country'
  | ''

export interface WishList {
  name: string
  ids: string[]
}
