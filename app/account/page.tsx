'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { User, Package, MapPin, Settings, LogOut } from 'lucide-react'
import { useAuthStore } from '@/lib/store'

export default function AccountPage() {
  const router = useRouter()
  const { user, isAuthenticated, logout } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, router])

  if (!user) return null

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const mockOrders = [
    {
      id: 'ORD-001',
      date: '2024-01-20',
      total: 89.97,
      status: 'Delivered',
      items: 2,
    },
    {
      id: 'ORD-002',
      date: '2024-01-15',
      total: 125.99,
      status: 'Shipped',
      items: 1,
    },
  ]

  return (
    <div className="pt-24 pb-16">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="mb-2">My Account</h1>
          <p className="text-xl text-gray-600">
            Welcome back, {user.firstName}!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="card p-6 sticky top-24">
              <nav className="space-y-2">
                <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg bg-primary-50 text-primary-600 font-semibold">
                  <User className="w-5 h-5" aria-hidden="true" />
                  <span>Profile</span>
                </button>
                <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <Package className="w-5 h-5" aria-hidden="true" />
                  <span>Orders</span>
                </button>
                <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                  <span>Addresses</span>
                </button>
                <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <Settings className="w-5 h-5" aria-hidden="true" />
                  <span>Settings</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-red-50 text-red-600 transition-colors"
                >
                  <LogOut className="w-5 h-5" aria-hidden="true" />
                  <span>Logout</span>
                </button>
              </nav>
            </div>
          </motion.div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Profile Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card p-8"
            >
              <h2 className="text-2xl font-bold mb-6">Profile Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-600">
                    First Name
                  </label>
                  <p className="text-lg font-semibold">{user.firstName}</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-600">
                    Last Name
                  </label>
                  <p className="text-lg font-semibold">{user.lastName}</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-600">
                    Email Address
                  </label>
                  <p className="text-lg font-semibold">{user.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-600">
                    Member Since
                  </label>
                  <p className="text-lg font-semibold">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <button className="btn-primary mt-6">
                Edit Profile
              </button>
            </motion.div>

            {/* Recent Orders */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card p-8"
            >
              <h2 className="text-2xl font-bold mb-6">Recent Orders</h2>
              <div className="space-y-4">
                {mockOrders.map((order) => (
                  <div
                    key={order.id}
                    className="border-2 border-gray-100 rounded-xl p-6 hover:border-primary-200 transition-colors"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <p className="font-bold text-lg mb-1">{order.id}</p>
                        <p className="text-gray-600 text-sm">
                          {new Date(order.date).toLocaleDateString()} • {order.items} item(s)
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span
                          className={`px-4 py-2 rounded-full text-sm font-semibold ${
                            order.status === 'Delivered'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}
                        >
                          {order.status}
                        </span>
                        <span className="text-xl font-bold text-primary-600">
                          ${order.total.toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <button className="btn-outline mt-4">
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
