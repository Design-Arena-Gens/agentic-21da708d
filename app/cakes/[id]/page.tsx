'use client'

import { useState, use } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Star, ShoppingCart, Heart, Share2, Check } from 'lucide-react'
import { mockCakes } from '@/lib/mockData'
import { useCartStore } from '@/lib/store'
import toast from 'react-hot-toast'

export default function CakeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const cake = mockCakes.find((c) => c.id === resolvedParams.id)
  const addItem = useCartStore((state) => state.addItem)
  
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState(0)
  const [selectedFrosting, setSelectedFrosting] = useState(0)
  const [customMessage, setCustomMessage] = useState('')
  const [quantity, setQuantity] = useState(1)

  if (!cake) {
    return (
      <div className="pt-24 pb-16">
        <div className="container-custom text-center">
          <h1>Cake Not Found</h1>
          <Link href="/cakes" className="btn-primary mt-8 inline-block">
            Back to Cakes
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    addItem({
      cake,
      quantity,
      selectedSize: cake.sizes[selectedSize],
      selectedFrosting: cake.frostingOptions[selectedFrosting],
      customMessage: customMessage || undefined,
    })
    toast.success('Added to cart!')
  }

  const relatedCakes = mockCakes
    .filter((c) => c.id !== cake.id && (c.category === cake.category || c.flavor === cake.flavor))
    .slice(0, 4)

  return (
    <div className="pt-24 pb-16">
      <div className="container-custom">
        {/* Breadcrumb */}
        <nav className="mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2 text-sm">
            <li><Link href="/" className="text-gray-600 hover:text-primary-600">Home</Link></li>
            <li className="text-gray-400">/</li>
            <li><Link href="/cakes" className="text-gray-600 hover:text-primary-600">Cakes</Link></li>
            <li className="text-gray-400">/</li>
            <li className="text-gray-900 font-semibold">{cake.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="sticky top-24">
              <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden mb-4">
                <Image
                  src={cake.images[selectedImage]}
                  alt={`${cake.name} - View ${selectedImage + 1}`}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {cake.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative h-24 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? 'border-primary-500 ring-2 ring-primary-200'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                    aria-label={`View image ${index + 1}`}
                  >
                    <Image
                      src={image}
                      alt={`${cake.name} thumbnail ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              {cake.dietary.map((diet) => (
                <span
                  key={diet}
                  className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full font-semibold"
                >
                  {diet}
                </span>
              ))}
            </div>

            <h1 className="text-4xl lg:text-5xl mb-4">{cake.name}</h1>

            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(cake.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-gray-600">
                {cake.rating} ({cake.reviewCount} reviews)
              </span>
            </div>

            <p className="text-xl text-gray-600 mb-8">{cake.description}</p>

            <div className="bg-primary-50 rounded-2xl p-6 mb-8">
              <div className="flex items-baseline space-x-4">
                <span className="text-4xl font-bold text-primary-600">
                  ${(cake.price * cake.sizes[selectedSize].priceMultiplier).toFixed(2)}
                </span>
                <span className="text-gray-600">Starting price</span>
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-6">
              <label className="block text-lg font-bold mb-3">
                Select Size
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {cake.sizes.map((size, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedSize(index)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      selectedSize === index
                        ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-200'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                    aria-label={`Select ${size.size}`}
                  >
                    <div className="font-bold text-gray-900">{size.size}</div>
                    <div className="text-sm text-gray-600">{size.servings} servings</div>
                    {selectedSize === index && (
                      <Check className="w-5 h-5 text-primary-600 mt-1 mx-auto" aria-hidden="true" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Frosting Selection */}
            <div className="mb-6">
              <label className="block text-lg font-bold mb-3">
                Frosting Option
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {cake.frostingOptions.map((frosting, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedFrosting(index)}
                    className={`p-3 rounded-xl border-2 transition-all ${
                      selectedFrosting === index
                        ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-200'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                    aria-label={`Select ${frosting} frosting`}
                  >
                    <div className="font-semibold text-gray-900 text-sm">{frosting}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Message */}
            <div className="mb-6">
              <label htmlFor="custom-message" className="block text-lg font-bold mb-3">
                Custom Message (Optional)
              </label>
              <input
                id="custom-message"
                type="text"
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                placeholder="e.g., Happy Birthday Sarah!"
                maxLength={50}
                className="input-field"
              />
              <p className="text-sm text-gray-500 mt-1">
                {customMessage.length}/50 characters
              </p>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <label htmlFor="quantity" className="block text-lg font-bold mb-3">
                Quantity
              </label>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 rounded-lg border-2 border-gray-200 hover:border-primary-400 font-bold text-xl"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <input
                  id="quantity"
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-20 text-center input-field"
                  min="1"
                  aria-label="Quantity"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 rounded-lg border-2 border-gray-200 hover:border-primary-400 font-bold text-xl"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <motion.button
                onClick={handleAddToCart}
                className="flex-1 btn-primary flex items-center justify-center space-x-2 text-lg py-4"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <ShoppingCart className="w-5 h-5" aria-hidden="true" />
                <span>Add to Cart</span>
              </motion.button>
              <button
                className="btn-outline flex items-center justify-center space-x-2"
                aria-label="Add to wishlist"
              >
                <Heart className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                className="btn-outline flex items-center justify-center space-x-2"
                aria-label="Share this cake"
              >
                <Share2 className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Additional Info */}
            <div className="border-t border-gray-200 pt-6">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Category:</span>
                  <span className="font-semibold">{cake.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Flavor:</span>
                  <span className="font-semibold">{cake.flavor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Occasions:</span>
                  <span className="font-semibold">{cake.occasion.join(', ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Availability:</span>
                  <span className="font-semibold text-green-600">In Stock</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Cakes */}
        {relatedCakes.length > 0 && (
          <section className="mt-24">
            <h2 className="text-3xl font-bold mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedCakes.map((relatedCake) => (
                <Link key={relatedCake.id} href={`/cakes/${relatedCake.id}`}>
                  <motion.div
                    className="card cursor-pointer"
                    whileHover={{ y: -8 }}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={relatedCake.images[0]}
                        alt={relatedCake.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold mb-2">{relatedCake.name}</h3>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-primary-600">
                          ${relatedCake.price.toFixed(2)}
                        </span>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                          <span className="text-sm">{relatedCake.rating}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
