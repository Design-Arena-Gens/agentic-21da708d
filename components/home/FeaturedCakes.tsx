'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Star, ShoppingCart } from 'lucide-react'
import { mockCakes } from '@/lib/mockData'
import { useCartStore } from '@/lib/store'
import toast from 'react-hot-toast'

export default function FeaturedCakes() {
  const addItem = useCartStore((state) => state.addItem)
  const featuredCakes = mockCakes.filter((cake) => cake.featured).slice(0, 4)

  const handleAddToCart = (cake: any, e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      cake,
      quantity: 1,
      selectedSize: cake.sizes[0],
      selectedFrosting: cake.frostingOptions[0],
    })
    toast.success('Added to cart!')
  }

  return (
    <section className="py-24 bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
            Featured Cakes
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most popular and highly-rated creations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredCakes.map((cake, index) => (
            <motion.div
              key={cake.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/cakes/${cake.id}`}>
                <motion.div
                  className="card group cursor-pointer"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={cake.images[0]}
                      alt={cake.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-lg">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                        <span className="font-bold text-sm">{cake.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-primary-600 transition-colors">
                      {cake.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {cake.description}
                    </p>

                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold text-primary-600">
                        ${cake.price.toFixed(2)}
                      </span>
                      <span className="text-sm text-gray-500">
                        {cake.reviewCount} reviews
                      </span>
                    </div>

                    {/* Dietary Tags */}
                    {cake.dietary.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {cake.dietary.slice(0, 2).map((diet) => (
                          <span
                            key={diet}
                            className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-semibold"
                          >
                            {diet}
                          </span>
                        ))}
                      </div>
                    )}

                    <motion.button
                      onClick={(e) => handleAddToCart(cake, e)}
                      className="w-full btn-primary flex items-center justify-center space-x-2"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      aria-label={`Add ${cake.name} to cart`}
                    >
                      <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                      <span>Add to Cart</span>
                    </motion.button>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/cakes">
            <motion.button
              className="btn-outline text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View All Cakes
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
