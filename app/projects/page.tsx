'use client'

import { useState } from 'react'
import { EyeIcon, CodeBracketIcon, StarIcon, LinkIcon, SparklesIcon } from '@heroicons/react/24/outline'

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: "RecyclifyPH - Waste Management Platform",
      description: "Capstone Project: A comprehensive waste management platform connecting communities with recycling facilities. Features real-time tracking, educational resources, and payment integration for recyclable materials.",
      image: "/api/placeholder/600/400",
      technologies: ["React", "Node.js", "MongoDB", "Express.js", "Google Maps API", "Payment Integration"],
      category: "capstone",
      githubUrl: "https://github.com/quinesmsa/recyclifyph",
      liveUrl: "https://recyclifyph.iteapp.site/",
      featured: true,
      academic: true,
      emoji: "🌱"
    },
    {
      id: 2,
      title: "School Management System",
      description: "A modern school website with student portal, faculty management, and administrative features. Built with responsive design and user-friendly interface for educational institutions.",
      image: "/api/placeholder/600/400",
      technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"],
      category: "web",
      githubUrl: "https://github.com/quinesmsa/school-website",
      liveUrl: "https://school-website-delta-six.vercel.app/",
      featured: true,
      academic: true,
      emoji: "🏫"
    }
  ]

  const filters = [
    { id: 'all', name: 'All Projects', emoji: '💫' },
    { id: 'capstone', name: 'Capstone', emoji: '🌟' },
    { id: 'featured', name: 'Featured', emoji: '⭐' },
    { id: 'web', name: 'Web Development', emoji: '🌐' }
  ]

  const filteredProjects = projects.filter(project => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'featured') return project.featured
    return project.category === activeFilter
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50 pt-20">
      <div className="relative z-10 container mx-auto px-6 py-20">
        
        {/* Header */}
        <section className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            My <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Projects</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A showcase of my real projects that demonstrate my skills and passion for development ✨
          </p>
        </section>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-5 py-3 rounded-2xl font-medium transition-all flex items-center ${
                activeFilter === filter.id
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg shadow-pink-500/25'
                  : 'bg-white/70 text-gray-600 hover:bg-white hover:shadow-lg border border-pink-200'
              }`}
            >
              <span className="mr-2">{filter.emoji}</span>
              {filter.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {filteredProjects.map(project => (
            <div 
              key={project.id}
              className="group bg-white/80 backdrop-blur-sm border border-pink-200 rounded-3xl overflow-hidden hover:bg-white hover:shadow-xl transition-all duration-500 hover:scale-105 cursor-pointer relative"
            >
              {/* Academic Badge */}
              {project.academic && (
                <div className="absolute top-4 left-4 bg-blue-400 text-white px-3 py-1 rounded-full text-sm font-bold z-10 shadow-lg">
                  🎓 Academic
                </div>
              )}

              {/* Featured Badge */}
              {project.featured && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-3 py-1 rounded-full text-sm font-bold z-10 flex items-center shadow-lg">
                  <StarIcon className="w-3 h-3 mr-1" />
                  Featured
                </div>
              )}

              {/* Capstone Badge */}
              {project.category === 'capstone' && (
                <div className="absolute top-12 left-4 bg-gradient-to-r from-green-400 to-emerald-500 text-white px-3 py-1 rounded-full text-sm font-bold z-10 shadow-lg">
                  🌟 Capstone Project
                </div>
              )}

              {/* Project Image */}
              <div className="relative h-48 bg-gradient-to-br from-pink-200 via-purple-200 to-rose-200 overflow-hidden">
                <div className="absolute inset-0 bg-white/30 group-hover:bg-white/10 transition-colors"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-6xl opacity-40">
                  {project.emoji}
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex space-x-4">
                    <a 
                      href={project.liveUrl}
                      className="bg-white text-pink-600 p-3 rounded-full hover:scale-110 transition-transform shadow-lg hover:shadow-pink-500/25"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <EyeIcon className="w-5 h-5" />
                    </a>
                    <a 
                      href={project.githubUrl}
                      className="bg-white text-purple-600 p-3 rounded-full hover:scale-110 transition-transform shadow-lg hover:shadow-purple-500/25"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <CodeBracketIcon className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-pink-600 transition-colors flex items-center">
                  <span className="mr-2">{project.emoji}</span>
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map(tech => (
                    <span 
                      key={tech}
                      className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm border border-pink-200 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex space-x-4">
                  <a 
                    href={project.liveUrl}
                    className="flex items-center text-green-500 hover:text-green-600 transition-colors text-sm font-medium"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <LinkIcon className="w-4 h-4 mr-2" />
                    Live Demo
                  </a>
                  <a 
                    href={project.githubUrl}
                    className="flex items-center text-purple-500 hover:text-purple-600 transition-colors text-sm font-medium"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <CodeBracketIcon className="w-4 h-4 mr-2" />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <div className="text-pink-300 text-6xl mb-4">🌸</div>
            <h3 className="text-xl text-gray-600 mb-2">No projects found</h3>
            <p className="text-gray-500">Try selecting a different filter</p>
          </div>
        )}

        {/* Projects Highlight Section */}
        <div className="mt-16 space-y-8 max-w-4xl mx-auto">
          {/* RecyclifyPH Highlight */}
          <div className="bg-gradient-to-r from-green-100 to-emerald-100 backdrop-blur-sm border border-green-200 rounded-3xl p-8 shadow-lg">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 bg-green-400 rounded-full mr-3 animate-pulse"></div>
              <span className="text-green-600 font-semibold flex items-center">
                <SparklesIcon className="w-4 h-4 mr-2" />
                Capstone Project Highlight
              </span>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-800 mb-4">RecyclifyPH - Making a Beautiful Difference 🌍</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              My capstone project, RecyclifyPH, addresses the growing waste management challenges in the Philippines 
              with an elegant and user-friendly solution. This platform connects communities with recycling facilities, 
              promotes environmental awareness with beautiful design, and provides real-time tracking of waste collection services. 
              It represents my commitment to using technology for social and environmental impact while maintaining aesthetic excellence.
            </p>
            
            <div className="flex space-x-4">
              <a 
                href="https://recyclifyph.iteapp.site/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-green-500/30 transition-all transform hover:scale-105"
              >
                🌟 Visit RecyclifyPH
              </a>
              <a 
                href="https://github.com/quinesmsa/recyclifyph"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-green-300 text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-green-50 transition-all transform hover:scale-105"
              >
                View Source Code
              </a>
            </div>
          </div>

          {/* School Website Highlight */}
          <div className="bg-gradient-to-r from-blue-100 to-indigo-100 backdrop-blur-sm border border-blue-200 rounded-3xl p-8 shadow-lg">
            <div className="flex items-center mb-4">
              <div className="w-3 h-3 bg-blue-400 rounded-full mr-3 animate-pulse"></div>
              <span className="text-blue-600 font-semibold flex items-center">
                <SparklesIcon className="w-4 h-4 mr-2" />
                Academic Project Highlight
              </span>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-800 mb-4">School Management System 🏫</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              A comprehensive school website designed to streamline educational institution operations. Features include 
              student portals, faculty management, course information, and administrative tools. Built with responsive 
              design to ensure accessibility across all devices, making education management more efficient and user-friendly.
            </p>
            
            <div className="flex space-x-4">
              <a 
                href="https://school-website-delta-six.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-blue-400 to-indigo-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all transform hover:scale-105"
              >
                🎓 Visit School Website
              </a>
              <a 
                href="https://github.com/quinesmsa/school-website"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-blue-300 text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-all transform hover:scale-105"
              >
                View Source Code
              </a>
            </div>
          </div>
        </div>

        {/* More Projects Coming Soon */}
        <div className="text-center mt-16">
          <div className="bg-white/80 backdrop-blur-sm border border-pink-200 rounded-3xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">More Projects Coming Soon! 💫</h3>
            <p className="text-gray-600 mb-6">
              I'm constantly working on new projects and learning new technologies. 
              Stay tuned for more exciting developments!
            </p>
            <div className="flex justify-center space-x-4 text-3xl">
              <span>✨</span>
              <span>🌸</span>
              <span>💕</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}