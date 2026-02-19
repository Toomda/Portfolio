'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const strengths = [
  { name: 'Clean & Maintainable Code', color: 'from-cyan-600 to-blue-600' },
  { name: 'AI-Driven Development & Automation', color: 'from-violet-500 to-purple-600' },
  { name: 'Client Communication', color: 'from-slate-700 to-slate-900' },
  { name: 'Scalable Software Architecture', color: 'from-indigo-600 to-purple-700' },
  { name: 'Technical Mentoring & Teaching', color: 'from-amber-500 to-yellow-400' },
  { name: 'Technical Leadership & Ownership', color: 'from-rose-500 to-pink-600' },
  { name: 'Rapid Learning & Adaptability', color: 'from-emerald-600 to-green-700' },
  { name: 'Independent & Collaborative Work Style', color: 'from-sky-500 to-blue-600' },
  { name: 'Product & Business Thinking', color: 'from-orange-500 to-amber-500' },
  { name: 'Performance Optimization', color: 'from-emerald-500 to-teal-600' },
]

const CoreStrengths = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section ref={ref} className="section-container py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-10"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Core Strengths
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {strengths.map((s, index) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{
              duration: 0.5,
              delay: index * 0.05,
              type: 'spring',
              stiffness: 120,
            }}
            whileHover={{ scale: 1.02 }}
            className="relative group"
          >
            <div
              className={`skill-badge relative overflow-hidden bg-gradient-to-r ${s.color} text-white/95 font-medium shadow-md ring-1 ring-black/5`}
            >
              <div className="absolute inset-0 bg-white/10 transform -skew-y-6 group-hover:skew-y-6 transition-transform duration-500" />
              <span className="relative z-10">{s.name}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default CoreStrengths
