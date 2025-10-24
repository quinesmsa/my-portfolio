'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Bars3Icon, XMarkIcon, SparklesIcon } from '@heroicons/react/24/outline'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/80 backdrop-blur-lg border-b border-pink-200 shadow-lg' : 'bg-transparent'
    }`}>
      <nav className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link 
            href="/" 
            className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent hover:scale-105 transition-transform flex items-center"
          >
            <SparklesIcon className="w-6 h-6 text-pink-400 mr-2" />
            My Portfolio
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-600 hover:text-pink-500 transition-colors font-medium flex items-center">
              💖 Home
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-purple-500 transition-colors font-medium flex items-center">
              👩‍🎓 About
            </Link>
            <Link href="/projects" className="text-gray-600 hover:text-rose-500 transition-colors font-medium flex items-center">
              💻 Projects
            </Link>
            <Link href="/contact" className="text-gray-600 hover:text-pink-500 transition-colors font-medium flex items-center">
              📧 Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden text-gray-600 hover:text-pink-500 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-6 space-y-4 pb-6 bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-pink-200">
            <Link 
              href="/" 
              className="block text-gray-600 hover:text-pink-500 transition-colors font-medium py-2 flex items-center"
              onClick={() => setIsMenuOpen(false)}
            >
              💖 Home
            </Link>
            <Link 
              href="/about" 
              className="block text-gray-600 hover:text-purple-500 transition-colors font-medium py-2 flex items-center"
              onClick={() => setIsMenuOpen(false)}
            >
              👩‍🎓 About
            </Link>
            <Link 
              href="/projects" 
              className="block text-gray-600 hover:text-rose-500 transition-colors font-medium py-2 flex items-center"
              onClick={() => setIsMenuOpen(false)}
            >
              💻 Projects
            </Link>
            <Link 
              href="/contact" 
              className="block text-gray-600 hover:text-pink-500 transition-colors font-medium py-2 flex items-center"
              onClick={() => setIsMenuOpen(false)}
            >
              📧 Contact
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}