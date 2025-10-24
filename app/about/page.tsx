'use client'

import { useState, useEffect } from 'react'
import { 
  AcademicCapIcon,
  BookOpenIcon,
  TrophyIcon,
  LightBulbIcon,
  HeartIcon,
  SparklesIcon
} from '@heroicons/react/24/outline'

export default function About() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const education = [
    {
      degree: 'Bachelor of Science in Information Technology',
      school: 'Davao Central College',
      year: '2023 - 2026',
      gpa: '3.8/4.0',
      highlights: ['Dean\'s List', 'IT Department Scholarship'],
      emoji: '🎓'
    }
  ]

  const achievements = [
    {
      icon: TrophyIcon,
      title: 'Hackathon Winner',
      description: '1st place in University Hackathon 2023 - Created an eco-friendly app',
      year: '2023',
      emoji: '🏆'
    },
    {
      icon: BookOpenIcon,
      title: 'Dean\'s List',
      description: 'Academic excellence for multiple semesters with perfect attendance',
      year: '2021-2023',
      emoji: '📚'
    },
    {
      icon: LightBulbIcon,
      title: 'Research Project',
      description: 'Published paper on AI applications in environmental sustainability',
      year: '2023',
      emoji: '💡'
    }
  ]

  const skills = [
    { name: 'Web Development', level: 85, emoji: '🌐' },
    { name: 'UI/UX Design', level: 80, emoji: '🎨' },
    { name: 'Database Design', level: 75, emoji: '🗃️' },
    { name: 'Mobile Development', level: 70, emoji: '📱' },
    { name: 'Machine Learning', level: 65, emoji: '🤖' },
    { name: 'Project Management', level: 80, emoji: '📊' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50 pt-20">
      <div className="relative z-10 container mx-auto px-6 py-20">
        
        {/* Hero Section */}
        <section className="text-center mb-20">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
              About <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Me</span> 👩‍💻
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Passionate IT student with a creative vision for beautiful, user-friendly technology solutions ✨
            </p>
          </div>
        </section>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* Left Column - Bio & Education */}
          <div className="space-y-6">
            {/* Personal Bio */}
            <div className="bg-white/80 backdrop-blur-sm border border-pink-200 rounded-3xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <HeartIcon className="w-6 h-6 text-pink-500 mr-3" />
                My Story 💫
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Hello! I'm Ma Sophia Angela, a passionate Information Technology student with a love for 
                  creating beautiful digital experiences. I believe that technology should be both functional 
                  and aesthetically pleasing.
                </p>
                <p>
                  Throughout my academic journey, I've focused on developing solutions that not only solve 
                  problems but also bring joy to users. My capstone project, RecyclifyPH, reflects my commitment 
                  to using technology for environmental sustainability.
                </p>
                <p>
                  When I'm not coding, you can find me exploring new design trends, participating in hackathons, 
                  or enjoying a good cup of coffee while brainstorming my next creative project ☕
                </p>
              </div>
            </div>

            {/* Education */}
            <div className="bg-white/80 backdrop-blur-sm border border-blue-200 rounded-3xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <AcademicCapIcon className="w-6 h-6 text-blue-500 mr-3" />
                Education 🎓
              </h2>
              {education.map((edu, index) => (
                <div key={index} className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 flex items-center">
                      <span className="mr-2">{edu.emoji}</span>
                      {edu.degree}
                    </h3>
                    <p className="text-blue-500 font-medium text-lg">{edu.school}</p>
                    <p className="text-gray-500">{edu.year} • GPA: {edu.gpa}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {edu.highlights.map((highlight, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm border border-blue-200 font-medium"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Skills & Achievements */}
          <div className="space-y-6">
            {/* Skills */}
            <div className="bg-white/80 backdrop-blur-sm border border-purple-200 rounded-3xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <SparklesIcon className="w-6 h-6 text-purple-500 mr-3" />
                Skills & Proficiencies 🌟
              </h2>
              <div className="space-y-4">
                {skills.map((skill, index) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700 font-medium flex items-center">
                        <span className="mr-2">{skill.emoji}</span>
                        {skill.name}
                      </span>
                      <span className="text-gray-500 text-sm">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-3 shadow-inner">
                      <div 
                        className="bg-gradient-to-r from-pink-400 to-purple-500 h-3 rounded-full transition-all duration-1000 shadow-lg"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white/80 backdrop-blur-sm border border-rose-200 rounded-3xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <TrophyIcon className="w-6 h-6 text-rose-500 mr-3" />
                Achievements 🏆
              </h2>
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 rounded-2xl bg-rose-50 hover:bg-rose-100 transition-colors border border-rose-200">
                    <div className="p-2 bg-gradient-to-r from-rose-400 to-pink-500 rounded-xl shadow-lg">
                      <achievement.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-800 font-semibold flex items-center">
                        <span className="mr-2">{achievement.emoji}</span>
                        {achievement.title}
                      </h3>
                      <p className="text-gray-600 text-sm mt-1">{achievement.description}</p>
                      <span className="text-rose-500 text-xs font-medium mt-2 inline-block">
                        {achievement.year}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Fun Facts */}
            <div className="bg-white/80 backdrop-blur-sm border border-green-200 rounded-3xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                🌸 Fun Facts
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  'Love pastel colors', 'Coffee enthusiast', 'UI/UX lover',
                  'Nature photographer', 'Book reader', 'Music lover',
                  'Travel dreamer', 'Cat person 🐱'
                ].map((fact) => (
                  <div 
                    key={fact}
                    className="p-3 rounded-xl bg-green-50 hover:bg-green-100 transition-colors text-center border border-green-200"
                  >
                    <span className="text-gray-700 text-sm">{fact}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}