'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Star, ShoppingCart, SlidersHorizontal, X } from 'lucide-react'
import { mockCakes } from '@/lib/mockData'
import { useCartStore } from '@/lib/store'
import toast from 'react-hot-toast'
import { FilterOptions } from '@/types'

export default function CakesPage() {
  const addItem = useCartStore((state) => state.addItem)
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState<FilterOptions>({
    sortBy: 'name',
  })

  const filteredAndSortedCakes = useMemo(() => {
    let result = [...mockCakes]

    // Apply filters
    if (filters.category) {
      result = result.filter((cake) => cake.category === filters.category)
    }
    if (filters.flavor) {
      result = result.filter((cake) => cake.flavor === filters.flavor)
    }
    if (filters.occasion) {
      result = result.filter((cake) => cake.occasion.includes(filters.occasion!))
    }
    if (filters.dietary && filters.dietary.length > 0) {
      result = result.filter((cake) =>
        filters.dietary!.some((diet) => cake.dietary.includes(diet))
      )
    }
    if (filters.minPrice !== undefined) {
      result = result.filter((cake) => cake.price >= filters.minPrice!)
    }
    if (filters.maxPrice !== undefined) {
      result = result.filter((cake) => cake.price <= filters.maxPrice!)
    }

    // Apply sorting
    switch (filters.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'name':
      default:
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
    }

    return result
  }, [filters])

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

  const handleFilterChange = (key: keyof FilterOptions, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const clearFilters = () => {
    setFilters({ sortBy: 'name' })
  }

  return (
    <div className="pt-24 pb-16">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="mb-4">Our Cake Collection</h1>
          <p className="text-xl text-gray-600">
            Discover handcrafted cakes for every occasion
          </p>
        </motion.div>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-outline flex items-center space-x-2"
              aria-label="Toggle filters"
              aria-expanded={showFilters}
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              <span>Filters</span>
            </button>
            {Object.keys(filters).length > 1 && (
              <button
                onClick={clearFilters}
                className="text-primary-600 hover:text-primary-700 font-semibold text-sm flex items-center space-x-1"
                aria-label="Clear all filters"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </div>

          <div className="flex items-center space-x-4">
            <label htmlFor="sort-by" className="text-gray-700 font-semibold">
              Sort by:
            </label>
            <select
              id="sort-by"
              value={filters.sortBy}
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              className="input-field py-2"
              aria-label="Sort cakes by"
            >
              <option value="name">Name</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-white rounded-2xl shadow-lg p-6 mb-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Category */}
              <div>
                <label htmlFor="category" className="block text-sm font-semibold mb-2">
                  Category
                </label>
                <select
                  id="category"
                  value={filters.category || ''}
                  onChange={(e) => handleFilterChange('category', e.target.value || undefined)}
                  className="input-field py-2"
                >
                  <option value="">All Categories</option>
                  <option value="Chocolate">Chocolate</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Special">Special</option>
                  <option value="Fruit">Fruit</option>
                  <option value="Vegan">Vegan</option>
                </select>
              </div>

              {/* Flavor */}
              <div>
                <label htmlFor="flavor" className="block text-sm font-semibold mb-2">
                  Flavor
                </label>
                <select
                  id="flavor"
                  value={filters.flavor || ''}
                  onChange={(e) => handleFilterChange('flavor', e.target.value || undefined)}
                  className="input-field py-2"
                >
                  <option value="">All Flavors</option>
                  <option value="Chocolate">Chocolate</option>
                  <option value="Vanilla">Vanilla</option>
                  <option value="Red Velvet">Red Velvet</option>
                  <option value="Lemon">Lemon</option>
                  <option value="Strawberry">Strawberry</option>
                  <option value="Carrot">Carrot</option>
                </select>
              </div>

              {/* Occasion */}
              <div>
                <label htmlFor="occasion" className="block text-sm font-semibold mb-2">
                  Occasion
                </label>
                <select
                  id="occasion"
                  value={filters.occasion || ''}
                  onChange={(e) => handleFilterChange('occasion', e.target.value || undefined)}
                  className="input-field py-2"
                >
                  <option value="">All Occasions</option>
                  <option value="Birthday">Birthday</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Anniversary">Anniversary</option>
                  <option value="Celebration">Celebration</option>
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Price Range
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice || ''}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value ? Number(e.target.value) : undefined)}
                    className="input-field py-2 w-20"
                    aria-label="Minimum price"
                  />
                  <span>-</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice || ''}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
                    className="input-field py-2 w-20"
                    aria-label="Maximum price"
                  />
                </div>
              </div>
            </div>

            {/* Dietary Restrictions */}
            <div className="mt-6">
              <label className="block text-sm font-semibold mb-3">
                Dietary Restrictions
              </label>
              <div className="flex flex-wrap gap-3">
                {['Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free', 'Egg-Free'].map((diet) => (
                  <label key={diet} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.dietary?.includes(diet) || false}
                      onChange={(e) => {
                        const current = filters.dietary || []
                        const updated = e.target.checked
                          ? [...current, diet]
                          : current.filter((d) => d !== diet)
                        handleFilterChange('dietary', updated.length > 0 ? updated : undefined)
                      }}
                      className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                    />
                    <span className="text-sm">{diet}</span>
                  </label>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Results Count */}
        <p className="text-gray-600 mb-6">
          Showing {filteredAndSortedCakes.length} cake{filteredAndSortedCakes.length !== 1 ? 's' : ''}
        </p>

        {/* Cakes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredAndSortedCakes.map((cake, index) => (
            <motion.div
              key={cake.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Link href={`/cakes/${cake.id}`}>
                <motion.div
                  className="card group cursor-pointer h-full"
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
                    <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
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

        {filteredAndSortedCakes.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600 mb-4">
              No cakes found matching your criteria
            </p>
            <button onClick={clearFilters} className="btn-primary">
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
