'use client'

import { motion } from 'framer-motion'
import { Github, Twitter, Heart } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="section-container py-12 border-t border-gray-200/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center"
      >

        {/* Copyright */}
        <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
          <span>© 2026 Tom Lucksted</span>
        </div>

        {/* Decorative Line */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-6 h-px bg-gradient-to-r from-transparent via-primary-300 to-transparent mx-auto max-w-xs"
        />
      </motion.div>
    </footer>
  )
}

export default Footer
