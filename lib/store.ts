import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CartItem, User } from '@/types'

interface CartStore {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (cakeId: string) => void
  updateQuantity: (cakeId: string, quantity: number) => void
  clearCart: () => void
  getTotal: () => number
  getItemCount: () => number
}

interface AuthStore {
  user: User | null
  isAuthenticated: boolean
  login: (user: User) => void
  logout: () => void
  updateUser: (user: User) => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) =>
        set((state) => {
          const existingIndex = state.items.findIndex(
            (i) => i.cake.id === item.cake.id && i.selectedSize.size === item.selectedSize.size
          )
          if (existingIndex > -1) {
            const newItems = [...state.items]
            newItems[existingIndex].quantity += item.quantity
            return { items: newItems }
          }
          return { items: [...state.items, item] }
        }),
      removeItem: (cakeId) =>
        set((state) => ({
          items: state.items.filter((item) => item.cake.id !== cakeId),
        })),
      updateQuantity: (cakeId, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.cake.id === cakeId ? { ...item, quantity } : item
          ),
        })),
      clearCart: () => set({ items: [] }),
      getTotal: () => {
        const items = get().items
        return items.reduce(
          (total, item) =>
            total + item.cake.price * item.selectedSize.priceMultiplier * item.quantity,
          0
        )
      },
      getItemCount: () => {
        const items = get().items
        return items.reduce((count, item) => count + item.quantity, 0)
      },
    }),
    {
      name: 'cart-storage',
      skipHydration: true,
    }
  )
)

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
      updateUser: (user) => set({ user }),
    }),
    {
      name: 'auth-storage',
      skipHydration: true,
    }
  )
)
