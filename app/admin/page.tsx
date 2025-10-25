'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from 'recharts'
import {
  Package,
  ShoppingBag,
  Users,
  DollarSign,
  TrendingUp,
  Cake,
  Settings,
  LogOut,
  Eye,
  Edit,
  Trash2,
} from 'lucide-react'
import { useAuthStore } from '@/lib/store'
import { mockCakes } from '@/lib/mockData'

export default function AdminPage() {
  const router = useRouter()
  const { user, isAuthenticated, logout } = useAuthStore()
  const [activeTab, setActiveTab] = useState<'dashboard' | 'inventory' | 'orders' | 'customers'>('dashboard')

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      router.push('/login')
    }
  }, [isAuthenticated, user, router])

  if (!user || user.role !== 'admin') return null

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  // Mock data for charts
  const salesData = [
    { month: 'Jan', sales: 4200, orders: 120 },
    { month: 'Feb', sales: 5100, orders: 145 },
    { month: 'Mar', sales: 4800, orders: 135 },
    { month: 'Apr', sales: 6200, orders: 178 },
    { month: 'May', sales: 7500, orders: 215 },
    { month: 'Jun', sales: 8100, orders: 232 },
  ]

  const categoryData = [
    { name: 'Birthday', value: 35 },
    { name: 'Wedding', value: 25 },
    { name: 'Anniversary', value: 15 },
    { name: 'Special', value: 15 },
    { name: 'Other', value: 10 },
  ]

  const COLORS = ['#F8BBD0', '#E1BEE7', '#BBDEFB', '#C8E6C9', '#FFE0B2']

  const mockOrders = [
    { id: 'ORD-001', customer: 'John Doe', total: 89.97, status: 'Processing', date: '2024-01-20' },
    { id: 'ORD-002', customer: 'Jane Smith', total: 125.99, status: 'Shipped', date: '2024-01-19' },
    { id: 'ORD-003', customer: 'Bob Johnson', total: 56.99, status: 'Delivered', date: '2024-01-18' },
    { id: 'ORD-004', customer: 'Alice Brown', total: 178.50, status: 'Processing', date: '2024-01-17' },
  ]

  const mockCustomers = [
    { id: '1', name: 'John Doe', email: 'john@example.com', orders: 5, spent: 450.00 },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', orders: 3, spent: 325.00 },
    { id: '3', name: 'Bob Johnson', email: 'bob@example.com', orders: 8, spent: 720.00 },
  ]

  return (
    <div className="pt-24 pb-16 bg-gray-50 min-h-screen">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="mb-2">Admin Dashboard</h1>
          <p className="text-xl text-gray-600">
            Welcome back, {user.firstName}!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="card p-6 sticky top-24">
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg font-semibold transition-colors ${
                    activeTab === 'dashboard'
                      ? 'bg-primary-50 text-primary-600'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <TrendingUp className="w-5 h-5" aria-hidden="true" />
                  <span>Dashboard</span>
                </button>
                <button
                  onClick={() => setActiveTab('inventory')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg font-semibold transition-colors ${
                    activeTab === 'inventory'
                      ? 'bg-primary-50 text-primary-600'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <Cake className="w-5 h-5" aria-hidden="true" />
                  <span>Inventory</span>
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg font-semibold transition-colors ${
                    activeTab === 'orders'
                      ? 'bg-primary-50 text-primary-600'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <Package className="w-5 h-5" aria-hidden="true" />
                  <span>Orders</span>
                </button>
                <button
                  onClick={() => setActiveTab('customers')}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg font-semibold transition-colors ${
                    activeTab === 'customers'
                      ? 'bg-primary-50 text-primary-600'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <Users className="w-5 h-5" aria-hidden="true" />
                  <span>Customers</span>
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
          <div className="lg:col-span-4">
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    {
                      icon: DollarSign,
                      label: 'Total Revenue',
                      value: '$35,800',
                      change: '+12.5%',
                      color: 'from-green-400 to-green-600',
                    },
                    {
                      icon: ShoppingBag,
                      label: 'Total Orders',
                      value: '1,025',
                      change: '+8.2%',
                      color: 'from-blue-400 to-blue-600',
                    },
                    {
                      icon: Users,
                      label: 'Customers',
                      value: '342',
                      change: '+15.3%',
                      color: 'from-purple-400 to-purple-600',
                    },
                    {
                      icon: Cake,
                      label: 'Products',
                      value: mockCakes.length.toString(),
                      change: '+2',
                      color: 'from-pink-400 to-pink-600',
                    },
                  ].map((stat, index) => {
                    const Icon = stat.icon
                    return (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="card p-6"
                      >
                        <div
                          className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}
                        >
                          <Icon className="w-6 h-6 text-white" aria-hidden="true" />
                        </div>
                        <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                        <p className="text-3xl font-bold mb-2">{stat.value}</p>
                        <span className="text-green-600 text-sm font-semibold">
                          {stat.change} from last month
                        </span>
                      </motion.div>
                    )
                  })}
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Sales Chart */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="card p-6"
                  >
                    <h2 className="text-xl font-bold mb-6">Sales Overview</h2>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={salesData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="sales"
                          stroke="#F8BBD0"
                          strokeWidth={2}
                        />
                        <Line
                          type="monotone"
                          dataKey="orders"
                          stroke="#BBDEFB"
                          strokeWidth={2}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </motion.div>

                  {/* Category Distribution */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="card p-6"
                  >
                    <h2 className="text-xl font-bold mb-6">Sales by Category</h2>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={categoryData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) =>
                            `${name}: ${(percent * 100).toFixed(0)}%`
                          }
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {categoryData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </motion.div>
                </div>
              </div>
            )}

            {activeTab === 'inventory' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Cake Inventory</h2>
                  <button className="btn-primary">Add New Cake</button>
                </div>

                <div className="card overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                            Name
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                            Category
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                            Price
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                            Rating
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                            Status
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {mockCakes.slice(0, 6).map((cake) => (
                          <tr key={cake.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4">
                              <div className="font-semibold">{cake.name}</div>
                            </td>
                            <td className="px-6 py-4 text-gray-600">{cake.category}</td>
                            <td className="px-6 py-4 font-semibold">
                              ${cake.price.toFixed(2)}
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-1">
                                <span className="font-semibold">{cake.rating}</span>
                                <span className="text-gray-500 text-sm">
                                  ({cake.reviewCount})
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                                In Stock
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex space-x-2">
                                <button
                                  className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                                  aria-label="View cake"
                                >
                                  <Eye className="w-4 h-4 text-blue-600" aria-hidden="true" />
                                </button>
                                <button
                                  className="p-2 hover:bg-green-50 rounded-lg transition-colors"
                                  aria-label="Edit cake"
                                >
                                  <Edit className="w-4 h-4 text-green-600" aria-hidden="true" />
                                </button>
                                <button
                                  className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                                  aria-label="Delete cake"
                                >
                                  <Trash2 className="w-4 h-4 text-red-600" aria-hidden="true" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'orders' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold">Recent Orders</h2>

                <div className="space-y-4">
                  {mockOrders.map((order) => (
                    <div key={order.id} className="card p-6">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                          <p className="font-bold text-lg mb-1">{order.id}</p>
                          <p className="text-gray-600 text-sm">
                            Customer: {order.customer}
                          </p>
                          <p className="text-gray-600 text-sm">
                            Date: {new Date(order.date).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <select
                            value={order.status}
                            className="input-field py-2"
                            aria-label="Order status"
                          >
                            <option>Processing</option>
                            <option>Shipped</option>
                            <option>Delivered</option>
                            <option>Cancelled</option>
                          </select>
                          <span className="text-xl font-bold text-primary-600">
                            ${order.total.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'customers' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold">Customer Management</h2>

                <div className="card overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                            Name
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                            Email
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                            Orders
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                            Total Spent
                          </th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {mockCustomers.map((customer) => (
                          <tr key={customer.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 font-semibold">{customer.name}</td>
                            <td className="px-6 py-4 text-gray-600">{customer.email}</td>
                            <td className="px-6 py-4 font-semibold">{customer.orders}</td>
                            <td className="px-6 py-4 font-semibold text-primary-600">
                              ${customer.spent.toFixed(2)}
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex space-x-2">
                                <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors">
                                  <Eye className="w-4 h-4 text-blue-600" aria-hidden="true" />
                                </button>
                                <button className="p-2 hover:bg-green-50 rounded-lg transition-colors">
                                  <Edit className="w-4 h-4 text-green-600" aria-hidden="true" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
