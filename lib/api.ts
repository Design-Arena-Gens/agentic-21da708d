import axios from 'axios'
import { Cake, Order, User, FilterOptions } from '@/types'

// Mock API base URL - in production, this would point to Spring Boot backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token to requests
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('auth-token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

export const cakeApi = {
  getAll: async (filters?: FilterOptions): Promise<Cake[]> => {
    try {
      const { data } = await api.get('/cakes', { params: filters })
      return data
    } catch (error) {
      console.error('Error fetching cakes:', error)
      throw error
    }
  },

  getById: async (id: string): Promise<Cake> => {
    try {
      const { data } = await api.get(`/cakes/${id}`)
      return data
    } catch (error) {
      console.error('Error fetching cake:', error)
      throw error
    }
  },

  getFeatured: async (): Promise<Cake[]> => {
    try {
      const { data } = await api.get('/cakes/featured')
      return data
    } catch (error) {
      console.error('Error fetching featured cakes:', error)
      throw error
    }
  },
}

export const orderApi = {
  create: async (orderData: any): Promise<Order> => {
    try {
      const { data } = await api.post('/orders', orderData)
      return data
    } catch (error) {
      console.error('Error creating order:', error)
      throw error
    }
  },

  getByUserId: async (userId: string): Promise<Order[]> => {
    try {
      const { data } = await api.get(`/orders/user/${userId}`)
      return data
    } catch (error) {
      console.error('Error fetching orders:', error)
      throw error
    }
  },

  getById: async (orderId: string): Promise<Order> => {
    try {
      const { data } = await api.get(`/orders/${orderId}`)
      return data
    } catch (error) {
      console.error('Error fetching order:', error)
      throw error
    }
  },
}

export const authApi = {
  register: async (userData: any): Promise<User> => {
    try {
      const { data } = await api.post('/auth/register', userData)
      return data
    } catch (error) {
      console.error('Error registering user:', error)
      throw error
    }
  },

  login: async (email: string, password: string): Promise<{ user: User; token: string }> => {
    try {
      const { data } = await api.post('/auth/login', { email, password })
      return data
    } catch (error) {
      console.error('Error logging in:', error)
      throw error
    }
  },

  resetPassword: async (email: string): Promise<void> => {
    try {
      await api.post('/auth/reset-password', { email })
    } catch (error) {
      console.error('Error resetting password:', error)
      throw error
    }
  },
}

export const paymentApi = {
  createPaymentIntent: async (amount: number): Promise<{ clientSecret: string }> => {
    try {
      const { data } = await api.post('/payments/create-intent', { amount })
      return data
    } catch (error) {
      console.error('Error creating payment intent:', error)
      throw error
    }
  },
}

export default api
