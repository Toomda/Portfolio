'use client'

import { motion, useInView } from 'framer-motion'
import { useMemo, useRef } from 'react'

const CATEGORY_STYLES: Record<string, { color: string }> = {
  frontend: { color: 'from-blue-600 to-cyan-500' },
  mobile: { color: 'from-fuchsia-600 to-pink-500' },
  backend: { color: 'from-emerald-600 to-green-700' },
  data: { color: 'from-teal-600 to-emerald-600' },
  cloud: { color: 'from-slate-700 to-slate-900' },
  integrations: { color: 'from-violet-600 to-purple-700' },
}

const skills = [
  { name: 'React', category: 'frontend' },
  { name: 'Next.js', category: 'frontend' },
  { name: 'TypeScript', category: 'frontend' },
  { name: 'JavaScript', category: 'frontend' },

  { name: 'Flutter / Dart', category: 'mobile' },
  { name: 'React Native', category: 'mobile' },

  { name: 'Node.js', category: 'backend' },
  { name: 'C# / .NET', category: 'backend' },
  { name: 'Java', category: 'backend' },
  { name: 'API Design (REST, Webhooks)', category: 'backend' },

  { name: 'PostgreSQL', category: 'data' },
  { name: 'MS SQL', category: 'data' },
  { name: 'Supabase', category: 'data' },

  { name: 'Microsoft Azure', category: 'cloud' },
  { name: 'AWS', category: 'cloud' },
  { name: 'Git', category: 'cloud' },
  { name: 'CI/CD', category: 'cloud' },

  { name: 'Maps & Geolocation', category: 'integrations' },
  { name: 'AI Integrations (GPT)', category: 'integrations' },
]

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const groupedSkills = useMemo(() => {
    return skills.reduce<Record<string, typeof skills>>((acc, s) => {
      ;(acc[s.category] ??= []).push(s)
      return acc
    }, {})
  }, [])

  return (
    <section ref={ref} className="section-container py-10 md:py-16 relative">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-10"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Skills
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
      </motion.div>

      {/* Skill Blocks */}
      <div className="space-y-10">
        {Object.keys(CATEGORY_STYLES).map((key) => {
          const meta = CATEGORY_STYLES[key]
          const items = groupedSkills[key]
          if (!items?.length) return null

          return (
            <div key={key} className="relative">
              {/* Left Accent Line */}
              <div
                className={`absolute left-0 top-0 h-full w-[3px] rounded-full bg-gradient-to-b ${meta.color} opacity-80`}
              />

              <div className="pl-6">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                  {items.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                      transition={{
                        duration: 0.45,
                        delay: index * 0.05,
                        type: 'spring',
                        stiffness: 120,
                      }}
                      whileHover={{ scale: 1.03 }}
                      className="relative group"
                    >
                      <div
                        className={`skill-badge relative overflow-hidden bg-gradient-to-r ${meta.color} text-white/95 font-medium shadow-md ring-1 ring-black/5`}
                      >
                        <div className="absolute inset-0 bg-white/10 transform -skew-y-6 group-hover:skew-y-6 transition-transform duration-500" />
                        <span className="relative z-10">{skill.name}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Skills
