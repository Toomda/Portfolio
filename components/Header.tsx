"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Github, GraduationCap, Code } from "lucide-react";

const Header = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="section-container py-10 md:py-14"
    >
      <div className="text-center">
        {/* Profile Image */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto mb-8 w-32 h-32 md:w-40 md:h-40"
        >
          {/* Animated gradient background */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-accent-400 rounded-full animate-pulse opacity-75 blur-sm"></div>

          {/* Image container with better aspect ratio handling */}
          <div className="relative z-10 w-full h-full rounded-full overflow-hidden border-4 border-white shadow-2xl bg-white">
            <Image
              src="/portrait.jpg"
              alt="Tom Lucksted"
              fill
              sizes="(max-width: 768px) 128px, 160px"
              className="object-cover object-center hover:scale-110 transition-transform duration-500"
              priority
            />
          </div>
        </motion.div>

        {/* Name and Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Tom Lucksted
          </h1>
          <h2 className="text-xl md:text-2xl gradient-text font-semibold mb-2">
            Fullstack Developer
          </h2>
          <p className="text-lg text-gray-600 mb-8">28 years old</p>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex justify-center space-x-6"
        >
          <motion.a
            href="https://github.com/Toomda"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link group"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github className="w-6 h-6 text-gray-600 group-hover:text-primary-600 transition-colors" />
          </motion.a>
          <motion.a
            href="https://www.udemy.com/course/minecraft-fabric-campus-werde-minecraft-modding-experte/?referralCode=5D9147F3C4FCAE797345"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link group"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <GraduationCap className="w-6 h-6 text-gray-600 group-hover:text-primary-600 transition-colors" />
          </motion.a>
          <motion.a
            href="https://de.fiverr.com/s/BR4b94b"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link group flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-gray-600 group-hover:text-[#1DBF73] transition-colors"
              fill="currentColor"
            >
              <path
                transform="translate(-5, 2)"
                d="M21.9 6.4h-3.1v-1c0-1 .4-1.6 1.5-1.6h1.6V0h-2.3c-3 0-4.4 1.3-4.4 4.3v2.1H12V9h3.2v12h3.7V9h3V6.4z"
              />
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;
