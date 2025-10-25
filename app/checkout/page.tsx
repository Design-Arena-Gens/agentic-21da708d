'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { CreditCard, MapPin, Truck, Check } from 'lucide-react'
import { useCartStore } from '@/lib/store'
import toast from 'react-hot-toast'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getTotal, clearCart } = useCartStore()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    phone: '',
    shippingMethod: 'standard',
    paymentMethod: 'card',
  })

  const subtotal = getTotal()
  const tax = subtotal * 0.08
  const shipping = formData.shippingMethod === 'express' ? 19.99 : subtotal > 50 ? 0 : 9.99
  const total = subtotal + tax + shipping

  const estimatedDelivery = formData.shippingMethod === 'express' 
    ? new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString()
    : new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (step === 1) {
      setStep(2)
    } else if (step === 2) {
      setStep(3)
    } else {
      // Process payment
      toast.loading('Processing payment...')
      setTimeout(() => {
        toast.dismiss()
        toast.success('Order placed successfully!')
        clearCart()
        router.push('/order-confirmation')
      }, 2000)
    }
  }

  const steps = [
    { number: 1, name: 'Shipping', icon: MapPin },
    { number: 2, name: 'Delivery', icon: Truck },
    { number: 3, name: 'Payment', icon: CreditCard },
  ]

  if (items.length === 0 && typeof window !== 'undefined') {
    router.push('/cart')
    return null
  }
  
  if (items.length === 0) {
    return null
  }

  return (
    <div className="pt-24 pb-16 bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <div className="container-custom">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          Checkout
        </motion.h1>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center">
            {steps.map((s, index) => {
              const Icon = s.icon
              const isCompleted = step > s.number
              const isCurrent = step === s.number
              
              return (
                <div key={s.number} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                        isCompleted
                          ? 'bg-green-500'
                          : isCurrent
                          ? 'bg-primary-500'
                          : 'bg-gray-300'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="w-8 h-8 text-white" aria-hidden="true" />
                      ) : (
                        <Icon className="w-8 h-8 text-white" aria-hidden="true" />
                      )}
                    </div>
                    <span
                      className={`mt-2 text-sm font-semibold ${
                        isCurrent ? 'text-primary-600' : 'text-gray-600'
                      }`}
                    >
                      {s.name}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`w-24 h-1 mx-4 ${
                        isCompleted ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Step 1: Shipping Information */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="card p-8"
                >
                  <h2 className="text-2xl font-bold mb-6">Shipping Information</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold mb-2">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="input-field"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-semibold mb-2">
                          First Name *
                        </label>
                        <input
                          id="firstName"
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-semibold mb-2">
                          Last Name *
                        </label>
                        <input
                          id="lastName"
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          required
                          className="input-field"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="address" className="block text-sm font-semibold mb-2">
                        Street Address *
                      </label>
                      <input
                        id="address"
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        required
                        className="input-field"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="city" className="block text-sm font-semibold mb-2">
                          City *
                        </label>
                        <input
                          id="city"
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          required
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label htmlFor="state" className="block text-sm font-semibold mb-2">
                          State *
                        </label>
                        <input
                          id="state"
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          required
                          className="input-field"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="zipCode" className="block text-sm font-semibold mb-2">
                          ZIP Code *
                        </label>
                        <input
                          id="zipCode"
                          type="text"
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleInputChange}
                          required
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="input-field"
                        />
                      </div>
                    </div>
                  </div>

                  <button type="submit" className="btn-primary w-full mt-6">
                    Continue to Delivery
                  </button>
                </motion.div>
              )}

              {/* Step 2: Delivery Method */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="card p-8"
                >
                  <h2 className="text-2xl font-bold mb-6">Delivery Method</h2>
                  
                  <div className="space-y-4">
                    <label className="flex items-start p-4 border-2 rounded-xl cursor-pointer hover:border-primary-400 transition-all">
                      <input
                        type="radio"
                        name="shippingMethod"
                        value="standard"
                        checked={formData.shippingMethod === 'standard'}
                        onChange={handleInputChange}
                        className="mt-1 mr-4"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-bold text-lg">Standard Delivery</p>
                            <p className="text-sm text-gray-600">5-7 business days</p>
                          </div>
                          <span className="font-bold text-primary-600">
                            {subtotal > 50 ? 'FREE' : '$9.99'}
                          </span>
                        </div>
                      </div>
                    </label>

                    <label className="flex items-start p-4 border-2 rounded-xl cursor-pointer hover:border-primary-400 transition-all">
                      <input
                        type="radio"
                        name="shippingMethod"
                        value="express"
                        checked={formData.shippingMethod === 'express'}
                        onChange={handleInputChange}
                        className="mt-1 mr-4"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-bold text-lg">Express Delivery</p>
                            <p className="text-sm text-gray-600">2-3 business days</p>
                          </div>
                          <span className="font-bold text-primary-600">$19.99</span>
                        </div>
                      </div>
                    </label>
                  </div>

                  <div className="flex gap-4 mt-6">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="btn-outline flex-1"
                    >
                      Back
                    </button>
                    <button type="submit" className="btn-primary flex-1">
                      Continue to Payment
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Payment */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="card p-8"
                >
                  <h2 className="text-2xl font-bold mb-6">Payment Information</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="cardNumber" className="block text-sm font-semibold mb-2">
                        Card Number *
                      </label>
                      <input
                        id="cardNumber"
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        required
                        className="input-field"
                      />
                    </div>

                    <div>
                      <label htmlFor="cardName" className="block text-sm font-semibold mb-2">
                        Cardholder Name *
                      </label>
                      <input
                        id="cardName"
                        type="text"
                        placeholder="John Doe"
                        required
                        className="input-field"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="expiry" className="block text-sm font-semibold mb-2">
                          Expiry Date *
                        </label>
                        <input
                          id="expiry"
                          type="text"
                          placeholder="MM/YY"
                          required
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label htmlFor="cvv" className="block text-sm font-semibold mb-2">
                          CVV *
                        </label>
                        <input
                          id="cvv"
                          type="text"
                          placeholder="123"
                          required
                          className="input-field"
                        />
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4 mt-6">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                          <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                        </svg>
                        <span>Your payment information is secure and encrypted</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 mt-6">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="btn-outline flex-1"
                    >
                      Back
                    </button>
                    <button type="submit" className="btn-primary flex-1">
                      Place Order
                    </button>
                  </div>
                </motion.div>
              )}
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card p-6 sticky top-24"
            >
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <div className="flex-1">
                      <p className="font-semibold">{item.cake.name}</p>
                      <p className="text-gray-600 text-xs">
                        {item.selectedSize.size} × {item.quantity}
                      </p>
                    </div>
                    <span className="font-semibold">
                      ${(item.cake.price * item.selectedSize.priceMultiplier * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-semibold">
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="text-primary-600">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {step >= 2 && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <p className="text-sm text-gray-600 mb-2">
                    <span className="font-semibold">Estimated Delivery:</span>
                  </p>
                  <p className="text-lg font-bold text-primary-600">
                    {estimatedDelivery}
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
