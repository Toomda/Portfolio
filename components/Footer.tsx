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
        {/* Social Links */}
        <div className="flex justify-center space-x-4 mb-6">
          <motion.a
            href="https://x.com/TomLucksted"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-gray-400 hover:text-primary-600 transition-colors"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <Twitter className="w-5 h-5" />
          </motion.a>
          <motion.a
            href="https://github.com/Toomda"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-gray-400 hover:text-primary-600 transition-colors"
            whileHover={{ scale: 1.1, rotate: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github className="w-5 h-5" />
          </motion.a>
        </div>

        {/* Copyright */}
        <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
          <span>© 2025 Tom Lucksted. All rights reserved.</span>
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Heart className="w-4 h-4 text-red-400 fill-current" />
          </motion.div>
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
