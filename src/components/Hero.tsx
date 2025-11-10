
// src/components/Hero.tsx
'use client'

import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'
import { useState } from 'react'
import ImageModal from './ImageModal'
const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 pt-16">
      <div className="container mx-auto px-4 text-center">
        {/* Avatar */}
          <div 
            className="w-36 h-36 mx-auto mb-8 mt-8 rounded-full overflow-hidden shadow-lg border-4 border-blue-500 dark:border-blue-400 flex items-center justify-center bg-white dark:bg-gray-800 cursor-pointer transform transition-transform hover:scale-105 duration-300"
            onClick={() => setIsModalOpen(true)}
          >
            <img
              src="/images/profile.jpg"
              alt="Profile Picture"
              className="w-full h-full object-cover"
            />
          </div>

        {/* Modal */}
        <ImageModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          imageUrl="/images/profile.jpg"
          alt="Profile Picture"
        />

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 dark:text-white mb-6">
          Hi, I'm <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:text-blue-400">Clive Chinkhuntha</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          A passionate <span className="font-semibold text-blue-600 dark:text-blue-400">Full Stack Developer</span>
          {' '} {/* adding space between words*/}
          specializing in React, Next.js, and modern web technologies.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a href="#projects" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700">
            View My Work
          </a>
          <a href="#contact" className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors duration-200 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700">
            Get In Touch
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center space-x-6 mb-12">
          <a href="https://github.com/" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            <Github size={24} />
          </a>
          <a href="https://linkedin.com" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            <Linkedin size={24} />
          </a>
          <a href="mailto: clivechinkhuntha1@gmail.com" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            <Mail size={24} />
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="animate-bounce">
          <a href="#about" className="text-gray-400 hover:text-blue-600 transition-colors">
            <ArrowDown size={24} />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero;