'use client'

import { motion } from 'framer-motion'
import Hero from '@/components/home/Hero'
import FeaturedCakes from '@/components/home/FeaturedCakes'
import Testimonials from '@/components/home/Testimonials'
import Categories from '@/components/home/Categories'
import Newsletter from '@/components/home/Newsletter'

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <Categories />
      <FeaturedCakes />
      <Testimonials />
      <Newsletter />
    </motion.div>
  )
}
