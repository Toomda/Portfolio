'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Fish, Video, Image as ImageIcon, Gamepad2, GraduationCap } from 'lucide-react'

const projects = [
  {
    title: 'Fishing Log App',
    description: 'An app to manage and record caught fish for a fishing map.',
    icon: Fish,
    color: 'from-blue-400 to-cyan-500',
    bgColor: 'bg-blue-50'
  },
  {
    title: 'Streaming Platform',
    description: 'A live streaming website similar to Twitch.',
    icon: Video,
    color: 'from-purple-400 to-pink-500',
    bgColor: 'bg-purple-50'
  },
  {
    title: 'Image Feedback Website',
    description: 'A platform to upload images and receive feedback via pins.',
    icon: ImageIcon,
    color: 'from-emerald-400 to-teal-500',
    bgColor: 'bg-emerald-50'
  },
  {
    title: 'Minecraft Mod Development',
    description: 'Custom Minecraft mods development.',
    icon: Gamepad2,
    color: 'from-orange-400 to-red-500',
    bgColor: 'bg-orange-50'
  },{
    title: 'Minecraft Modding Course',
    description: 'An online course teaching how to create Minecraft Fabric 1.21.4 mods from scratch.',
    icon: GraduationCap,
    color: 'from-green-400 to-blue-500',
    bgColor: 'bg-green-50'
  },
]

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section ref={ref} className="section-container py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Projects
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {projects.map((project, index) => {
          const IconComponent = project.icon
          return (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                type: "spring",
                stiffness: 100 
              }}
              whileHover={{ 
                y: -8,
                transition: { duration: 0.3 }
              }}
              className="project-card group relative overflow-hidden"
            >
              {/* Background Pattern */}
              <div className={`absolute top-0 right-0 w-32 h-32 ${project.bgColor} rounded-full -translate-y-16 translate-x-16 opacity-50 group-hover:scale-150 transition-transform duration-700`}></div>
              
              {/* Icon */}
              <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-r ${project.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <IconComponent className="w-8 h-8 text-white" />
              </div>
              
              {/* Content */}
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {project.description}
              </p>
              
              {/* Hover Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary-200 rounded-2xl transition-colors duration-300"></div>
            </motion.div>
          )
        })}
      </div>

      {/* Decorative Elements */}
      <div className="relative mt-12">
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-0 left-1/4 w-4 h-4 border-2 border-primary-300 rounded-sm opacity-30"
        />
        <motion.div
          animate={{
            rotate: -360,
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-0 right-1/3 w-6 h-6 border-2 border-accent-300 rounded-full opacity-20"
        />
      </div>
    </section>
  )
}

export default Projects
