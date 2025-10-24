'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ChevronDownIcon, PlayIcon, AcademicCapIcon, SparklesIcon } from '@heroicons/react/24/solid'

export default function Home() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50">
      {/* Animated Background with Flowers */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -inset-10 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
          <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/2 w-72 h-72 bg-rose-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 text-4xl opacity-20 animate-bounce">🌸</div>
        <div className="absolute top-40 right-20 text-3xl opacity-30 animate-bounce animation-delay-1000">💫</div>
        <div className="absolute bottom-40 left-20 text-4xl opacity-25 animate-bounce animation-delay-2000">✨</div>
        <div className="absolute bottom-20 right-10 text-3xl opacity-20 animate-bounce animation-delay-1500">🌺</div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center">
          <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            
            {/* Student Badge */}
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/80 backdrop-blur-sm border border-pink-200 shadow-lg mb-8">
              <AcademicCapIcon className="w-5 h-5 text-pink-500 mr-2" />
              <span className="text-sm text-gray-600 font-medium">Information Technology Student</span>
              <SparklesIcon className="w-4 h-4 text-pink-400 ml-2" />
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
              <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-rose-400 bg-clip-text text-transparent">
                Hello, I'm
              </span>
              <br />
              <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Ma Sophia Angela
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Passionate <span className="text-pink-500 font-semibold">IT Student</span> with a love for 
              <span className="text-purple-500 font-semibold"> creative coding</span> and 
              <span className="text-rose-500 font-semibold"> beautiful design</span>. Turning ideas into elegant digital solutions.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Link 
                href="/projects" 
                className="group relative bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-pink-500/30 transition-all duration-300 transform hover:scale-105 hover:rotate-1"
              >
                <span className="relative z-10 flex items-center">
                  View My Projects
                  <PlayIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity -z-10"></div>
              </Link>
              
              <Link 
                href="/contact" 
                className="group border-2 border-pink-300 text-gray-700 px-8 py-4 rounded-2xl font-semibold text-lg bg-white/60 backdrop-blur-sm hover:bg-pink-50 hover:border-pink-400 hover:text-pink-700 transition-all duration-300 transform hover:scale-105 hover:-rotate-1"
              >
                <span className="flex items-center">
                  Get In Touch
                  <ChevronDownIcon className="w-5 h-5 ml-2 group-hover:translate-y-1 transition-transform" />
                </span>
              </Link>
            </div>

            {/* Student Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
              {[
                { number: "4.0", label: "GPA", emoji: "📚" },
                { number: "2", label: "Projects", emoji: "💻" },
                { number: "2026", label: "Graduation", emoji: "🎓" }
              ].map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text mb-2 group-hover:scale-110 transition-transform">
                    {stat.number}
                  </div>
                  <div className="text-gray-500 flex items-center justify-center">
                    <span className="mr-2">{stat.emoji}</span>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Technologies */}
        <section className="py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Tech Stack</h2>
            <p className="text-gray-600">Technologies I love working with 💖</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
            {[
              'JavaScript', 'Python', 'React', 'Next.js', 'Node.js', 'HTML/CSS',
              'MongoDB', 'Git', 'Tailwind', 'TypeScript', 'Express', 'MySQL'
            ].map((tech) => (
              <div 
                key={tech}
                className="bg-white/70 backdrop-blur-sm border border-pink-200 rounded-2xl p-4 text-center hover:bg-white hover:shadow-lg hover:border-pink-300 transition-all duration-300 hover:scale-105 cursor-pointer group"
              >
                <div className="text-gray-700 font-semibold group-hover:text-pink-600 transition-colors">{tech}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Capstone Project Highlight */}
        <section className="py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Capstone Project</h2>
            <p className="text-gray-600">My passion project - RecyclifyPH 🌱</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm border border-pink-200 rounded-3xl p-8 hover:bg-white hover:shadow-xl transition-all duration-500 cursor-pointer group">
              <div className="flex items-center mb-4">
                <div className="w-3 h-3 bg-green-400 rounded-full mr-3 animate-pulse"></div>
                <span className="text-green-600 font-semibold">Featured Capstone Project</span>
                <SparklesIcon className="w-4 h-4 text-pink-400 ml-2" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-pink-600 transition-colors">RecyclifyPH - Waste Management Platform</h3>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                A beautiful platform that connects communities with recycling facilities, promoting 
                environmental awareness with an elegant user experience. Making sustainability stylish and accessible!
              </p>
              
              <div className="flex flex-wrap gap-3 mb-6">
                {['React', 'Node.js', 'MongoDB', 'Express', 'Google Maps API', 'Payment Integration'].map((tech) => (
                  <span 
                    key={tech}
                    className="px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm border border-pink-200 font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex space-x-4">
                <a 
                  href="https://recyclifyph.iteapp.site/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-green-500/30 transition-all transform hover:scale-105"
                >
                  🌟 Live Demo
                </a>
                <Link 
                  href="/projects"
                  className="border border-pink-300 text-pink-600 px-6 py-3 rounded-xl font-semibold hover:bg-pink-50 transition-all transform hover:scale-105"
                >
                  See All Projects
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 text-center">
          <div className="bg-gradient-to-r from-pink-500/10 to-purple-500/10 backdrop-blur-sm border border-pink-200 rounded-3xl p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Ready to create something beautiful together! 💕
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              I'm excited to bring my creative vision and technical skills to your next project. 
              Let's build something amazing that makes people smile! ✨
            </p>
            <Link 
              href="/contact"
              className="inline-flex items-center bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-pink-500/30 hover:scale-105 transition-all duration-300"
            >
              Let's Connect
              <SparklesIcon className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </section>
      </div>

      {/* Scroll Indicator */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-pink-300 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-pink-400 rounded-full mt-2"></div>
          </div>
        </div>
      </div>
    </div>
  )
}