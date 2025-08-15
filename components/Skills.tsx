'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const skills = [
  { name: 'React', color: 'from-blue-400 to-cyan-400' },
  { name: 'Next.js', color: 'from-gray-700 to-gray-900' },
  { name: 'TypeScript', color: 'from-blue-600 to-blue-800' },
  { name: 'Node.js', color: 'from-green-500 to-green-700' },
  { name: 'Flutter / Dart', color: 'from-sky-400 to-blue-500' },
  { name: 'React Native', color: 'from-purple-500 to-pink-500' },
  { name: 'Amazon AWS', color: 'from-orange-400 to-yellow-500' },
  { name: 'Supabase', color: 'from-emerald-400 to-teal-500' },
  { name: 'Google Maps API', color: 'from-red-500 to-pink-500' },
  { name: 'GPT API', color: 'from-violet-500 to-purple-600' },
  { name: 'Java', color: 'from-red-600 to-orange-600' },
]

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section ref={ref} className="section-container py-2 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Skills
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ 
              duration: 0.6, 
              delay: index * 0.1,
              type: "spring",
              stiffness: 100 
            }}
            whileHover={{ 
              scale: 1.05,
              rotate: [0, -1, 1, 0],
              transition: { duration: 0.3 }
            }}
            className="relative group"
          >
            <div className={`skill-badge relative overflow-hidden bg-gradient-to-r ${skill.color} text-white font-medium shadow-lg`}>
              <div className="absolute inset-0 bg-white/20 transform -skew-y-6 group-hover:skew-y-6 transition-transform duration-500"></div>
              <span className="relative z-10">{skill.name}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary-300 rounded-full opacity-60"
        />
        <motion.div
          animate={{
            y: [0, 15, 0],
            rotate: [0, -3, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute top-3/4 right-1/3 w-3 h-3 bg-accent-300 rounded-full opacity-40"
        />
      </div>
    </section>
  )
}

export default Skills
