'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1920&q=80"
          alt="Delicious chocolate cake"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/70 via-secondary-900/60 to-accent-900/70" />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 py-32">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center space-x-2 mb-6">
              <Sparkles className="w-6 h-6 text-primary-300" aria-hidden="true" />
              <span className="text-primary-200 font-semibold tracking-wide uppercase text-sm">
                Premium Handcrafted Cakes
              </span>
            </div>
            
            <h1 className="text-white mb-6 text-shadow leading-tight">
              Celebrate Every Sweet Moment
            </h1>
            
            <p className="text-xl md:text-2xl text-primary-100 mb-8 max-w-2xl">
              Discover artisanal cakes made with love and the finest ingredients. 
              From birthdays to weddings, we create memories that taste as good as they look.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/cakes">
                <motion.button
                  className="btn-primary flex items-center space-x-2 text-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Browse our cake collection"
                >
                  <span>Browse Cakes</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </motion.button>
              </Link>
              
              <Link href="/custom">
                <motion.button
                  className="btn-outline bg-white/10 backdrop-blur-sm text-white border-white hover:bg-white hover:text-primary-600 text-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Order a custom cake"
                >
                  Custom Order
                </motion.button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-wrap items-center gap-8 mt-12"
            >
              <div className="flex items-center space-x-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <span className="text-white font-semibold">4.9/5 Rating</span>
              </div>
              
              <div className="h-8 w-px bg-white/30" aria-hidden="true" />
              
              <div className="text-white">
                <span className="font-bold text-2xl">5000+</span>
                <span className="ml-2">Happy Customers</span>
              </div>
              
              <div className="h-8 w-px bg-white/30" aria-hidden="true" />
              
              <div className="text-white">
                <span className="font-bold text-2xl">100%</span>
                <span className="ml-2">Fresh Ingredients</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full p-1">
          <div className="w-1 h-3 bg-white rounded-full mx-auto" />
        </div>
      </motion.div>
    </section>
  )
}
