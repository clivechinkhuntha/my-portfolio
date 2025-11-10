
// src/components/Footer.tsx
'use client'

import { Heart, ArrowUp } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
  <footer className="bg-gray-900 text-white dark:bg-gray-900 dark:text-white">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Clive Chinkhuntha
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Full-stack developer passionate about creating amazing web experiences and solving complex problems.
            </p>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
              Back to top
            </button>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              {[
                { name: 'Home', href: '#home' },
                { name: 'About', href: '#about' },
                { name: 'Projects', href: '#projects' },
                { name: 'Skills', href: '#skills' },
                { name: 'Contact', href: '#contact' }
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect</h3>
            <div className="space-y-2">
              <a href="mailto: clivechinkhuntha1@gmail.com " className="block text-gray-400 hover:text-white transition-colors">
                clivechinkhuntha1@gmail.com
              </a>
              <a href="tel:+265 988827130" className="block text-gray-400 hover:text-white transition-colors">
               +265 988827130
              </a>
              <div className="flex gap-4 mt-4">
                {['GitHub', 'LinkedIn', 'Twitter'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 text-gray-400 mb-4 md:mb-0">
            <span>© {currentYear} Clive Chinkhuntha. Made with</span>
            <Heart className="w-4 h-4 fill-red-500 text-red-500" />
            <span>and Next.js</span>
          </div>
          
          <div className="text-gray-400 text-sm">
            <span>Built with </span>
            <span className="text-blue-400">React</span>
            <span>, </span>
            <span className="text-blue-400">Next.js</span>
            <span>, and </span>
            <span className="text-blue-400">Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer