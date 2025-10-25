export interface Cake {
  id: string
  name: string
  description: string
  price: number
  images: string[]
  category: string
  flavor: string
  occasion: string[]
  dietary: string[]
  sizes: CakeSize[]
  frostingOptions: string[]
  rating: number
  reviewCount: number
  inStock: boolean
  featured: boolean
}

export interface CakeSize {
  size: string
  servings: number
  priceMultiplier: number
}

export interface CartItem {
  cake: Cake
  quantity: number
  selectedSize: CakeSize
  selectedFrosting: string
  customMessage?: string
}

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: 'customer' | 'admin'
  addresses: Address[]
  createdAt: string
}

export interface Address {
  id: string
  street: string
  city: string
  state: string
  zipCode: string
  country: string
  isDefault: boolean
}

export interface Order {
  id: string
  userId: string
  items: OrderItem[]
  subtotal: number
  tax: number
  shipping: number
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  shippingAddress: Address
  paymentMethod: string
  estimatedDelivery: string
  createdAt: string
  updatedAt: string
}

export interface OrderItem {
  cakeId: string
  cakeName: string
  quantity: number
  size: string
  frosting: string
  customMessage?: string
  price: number
}

export interface Review {
  id: string
  userId: string
  userName: string
  cakeId: string
  rating: number
  comment: string
  createdAt: string
}

export interface Testimonial {
  id: string
  name: string
  rating: number
  comment: string
  image?: string
  date: string
}

export interface FilterOptions {
  category?: string
  flavor?: string
  occasion?: string
  dietary?: string[]
  minPrice?: number
  maxPrice?: number
  sortBy?: 'name' | 'price-asc' | 'price-desc' | 'rating' | 'newest'
}
