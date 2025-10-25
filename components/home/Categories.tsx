'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Cake, Heart, Users, Sparkles, Leaf, GlassWater } from 'lucide-react'

export default function Categories() {
  const categories = [
    {
      icon: Cake,
      name: 'Birthday',
      description: 'Make their day special',
      color: 'from-primary-400 to-primary-600',
      link: '/cakes?occasion=Birthday',
    },
    {
      icon: Heart,
      name: 'Wedding',
      description: 'Elegant celebration cakes',
      color: 'from-secondary-400 to-secondary-600',
      link: '/cakes?category=Wedding',
    },
    {
      icon: Users,
      name: 'Anniversary',
      description: 'Celebrate your love',
      color: 'from-accent-400 to-accent-600',
      link: '/cakes?occasion=Anniversary',
    },
    {
      icon: Sparkles,
      name: 'Custom',
      description: 'Design your dream cake',
      color: 'from-pink-400 to-pink-600',
      link: '/custom',
    },
    {
      icon: Leaf,
      name: 'Vegan',
      description: 'Plant-based delights',
      color: 'from-green-400 to-green-600',
      link: '/cakes?dietary=Vegan',
    },
    {
      icon: GlassWater,
      name: 'Gluten-Free',
      description: 'Safe & delicious',
      color: 'from-blue-400 to-blue-600',
      link: '/cakes?dietary=Gluten-Free',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="py-24 bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
            Browse by Category
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find the perfect cake for every occasion and dietary preference
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <motion.div key={category.name} variants={itemVariants}>
                <Link href={category.link}>
                  <motion.div
                    className="card p-8 cursor-pointer group"
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-8 h-8 text-white" aria-hidden="true" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-gray-900">
                      {category.name}
                    </h3>
                    <p className="text-gray-600">{category.description}</p>
                    <div className="mt-4 flex items-center text-primary-600 font-semibold group-hover:gap-2 transition-all">
                      <span>Explore</span>
                      <motion.span
                        initial={{ x: 0 }}
                        className="inline-block"
                        animate={{ x: [0, 4, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      >
                        →
                      </motion.span>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
