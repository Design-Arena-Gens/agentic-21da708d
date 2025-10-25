'use client'

import Link from 'next/link'
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Cake } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50 mt-24">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Cake className="w-8 h-8 text-primary-500" aria-hidden="true" />
              <span className="text-2xl font-bold bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
                Sweet Delights
              </span>
            </div>
            <p className="text-gray-600 mb-6">
              Crafting delicious memories since 2010. Premium cakes for every special occasion.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white rounded-full hover:bg-primary-100 transition-colors"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="w-5 h-5 text-primary-500" aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white rounded-full hover:bg-primary-100 transition-colors"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-5 h-5 text-primary-500" aria-hidden="true" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white rounded-full hover:bg-primary-100 transition-colors"
                aria-label="Follow us on Twitter"
              >
                <Twitter className="w-5 h-5 text-primary-500" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-gray-900">Quick Links</h3>
            <ul className="space-y-3">
              {['Shop Cakes', 'About Us', 'Contact', 'FAQs', 'Terms & Conditions', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase().replace(/\s+/g, '-').replace('&', '')}`}
                    className="text-gray-600 hover:text-primary-500 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-gray-900">Categories</h3>
            <ul className="space-y-3">
              {['Birthday Cakes', 'Wedding Cakes', 'Anniversary Cakes', 'Custom Cakes', 'Vegan Cakes', 'Gluten-Free'].map((item) => (
                <li key={item}>
                  <Link
                    href={`/cakes?category=${encodeURIComponent(item)}`}
                    className="text-gray-600 hover:text-primary-500 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-gray-900">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span className="text-gray-600">
                  123 Baker Street<br />
                  Sweet City, SC 12345
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary-500 flex-shrink-0" aria-hidden="true" />
                <a href="tel:+1234567890" className="text-gray-600 hover:text-primary-500 transition-colors">
                  (123) 456-7890
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary-500 flex-shrink-0" aria-hidden="true" />
                <a href="mailto:info@sweetdelights.com" className="text-gray-600 hover:text-primary-500 transition-colors">
                  info@sweetdelights.com
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <p className="text-sm text-gray-600 font-semibold mb-2">Business Hours:</p>
              <p className="text-sm text-gray-600">Mon-Fri: 9AM - 8PM</p>
              <p className="text-sm text-gray-600">Sat-Sun: 10AM - 6PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-600 text-sm">
              © {currentYear} Sweet Delights. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy" className="text-gray-600 hover:text-primary-500 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-600 hover:text-primary-500 transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-gray-600 hover:text-primary-500 transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
