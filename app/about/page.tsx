'use client'

import { useState, useEffect } from 'react'
import {
  AcademicCapIcon,
  BookOpenIcon,
  TrophyIcon,
  LightBulbIcon,
  HeartIcon,
  SparklesIcon,
  DocumentArrowDownIcon
} from '@heroicons/react/24/outline'
import Image from 'next/image'

export default function About() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const education = [
    {
      degree: 'Bachelor of Science in Information Technology',
      school: 'Davao Central College',
      year: '2022 - 2026',
      highlights: ["Dean's List", 'Bronze Awardee', 'first place in DEMO DAY ']
    }
  ]

  const achievements = [
    {
      title: 'ASEAN Digital Awards 2026',
      description: 'Bronze Award for Digital Innovation',
      emoji: '🏆'
    },
    {
      title: "First Place",
      description: 'SD Incubation Cohort 1 Demo Day',
      emoji: '🏆'
    },
    {
      title: 'Research Project',
      description: 'Environmental sustainability',
      emoji: '💡'
    }
  ]

  const certificates = [
    { image: "/cert1.png" },
    { image: "/cert2.png" },
    { image: "/cert3.jpg" },
    { image: "/cert4.png" },
    { image: "/cert5.jpg" }
  ]

  const aseanImages = [
    "/asean1.jpg",
    "/asean2.jpg",
    "/asean3.jpg",
    "/asean4.jpg",
    "/asean5.jpg"
  ]

  // Resume download handler
  const downloadResume = () => {
    // Replace with your actual resume PDF path
    const resumePath = "/resume.pdf"
    const link = document.createElement('a')
    link.href = resumePath
    link.download = "Ma_Sophia_Angela_Resume.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50 pt-28 font-['Inter',system-ui,-apple-system,sans-serif]">

      <div className="max-w-6xl mx-auto px-6 space-y-24">

        {/* HERO - enhanced with bigger profile, better typography, and animated underline */}
        <section className={`text-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}>

          {/* PROFILE IMAGE - enhanced with double ring and glow effect */}
          <div className="relative w-64 h-64 mx-auto mb-8 group">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 opacity-75 blur-xl group-hover:opacity-100 transition duration-500"></div>
            <div className="relative w-full h-full rounded-full border-4 border-white shadow-2xl overflow-hidden ring-4 ring-pink-200/50">
              <Image
                src="/profile-picture.jpg"
                alt="Profile"
                fill
                className="rounded-full object-cover"
                priority
              />
            </div>
          </div>

          <h1 className="text-7xl md:text-8xl font-black tracking-tight text-gray-800">
            About <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">Me</span>
          </h1>
          
          <div className="flex justify-center mt-4 mb-6">
            <div className="w-24 h-1.5 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full"></div>
          </div>

          <p className="text-xl text-gray-600 mt-4 max-w-2xl mx-auto leading-relaxed font-medium">
            Passionate IT professional building creative, modern, and meaningful digital solutions ✨
          </p>
          
          {/* Added tagline badges */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <span className="px-4 py-1.5 bg-white/60 backdrop-blur-sm rounded-full text-sm font-semibold text-pink-600 shadow-sm">💻 Full Stack Dev</span>
            <span className="px-4 py-1.5 bg-white/60 backdrop-blur-sm rounded-full text-sm font-semibold text-purple-600 shadow-sm">🎨 UI/UX Enthusiast</span>
            <span className="px-4 py-1.5 bg-white/60 backdrop-blur-sm rounded-full text-sm font-semibold text-rose-600 shadow-sm">🌱 Sustainability</span>
          </div>

          {/* RESUME BUTTON - Added here */}
          <div className="mt-10">
            <button
              onClick={downloadResume}
              className="group inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-3 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <DocumentArrowDownIcon className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              Download My Resume
              <SparklesIcon className="w-4 h-4 opacity-80" />
            </button>
            <p className="text-xs text-gray-500 mt-3">PDF format • Updated 2026</p>
          </div>
        </section>

        {/* STORY + EDUCATION - enhanced with gradient borders and better spacing */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* STORY - improved with gradient border and icon styling */}
          <div className="group bg-white/60 backdrop-blur-xl border-2 border-pink-100 hover:border-pink-300 p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl">
                <HeartIcon className="w-7 h-7 text-pink-500" />
              </div>
              <h2 className="font-bold text-2xl text-gray-800">My Story</h2>
            </div>

            <p className="text-gray-700 leading-relaxed text-base">
              I am an IT professional passionate about building user-friendly systems like RecyclifyPH.
              I love combining design and technology to create real-world impact and beautiful user experiences.
            </p>
            
            {/* Added personal touch and resume link */}
            <div className="mt-6 pt-4 border-t border-pink-100 space-y-3">
              <p className="text-sm text-gray-500 italic">📍 Based in Davao, Philippines</p>
              <button
                onClick={downloadResume}
                className="inline-flex items-center gap-2 text-sm text-pink-600 hover:text-pink-700 font-medium transition-colors group/btn"
              >
                <DocumentArrowDownIcon className="w-4 h-4 group-hover/btn:translate-y-0.5 transition-transform" />
                View full resume
              </button>
            </div>
          </div>

          {/* EDUCATION - enhanced with gradient border and better highlight pills */}
          <div className="group bg-white/60 backdrop-blur-xl border-2 border-blue-100 hover:border-blue-300 p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl">
                <AcademicCapIcon className="w-7 h-7 text-blue-600" />
              </div>
              <h2 className="font-bold text-2xl text-gray-800">Education</h2>
            </div>

            {education.map((e, i) => (
              <div key={i}>
                <p className="font-bold text-xl text-gray-800">{e.degree}</p>
                <p className="text-gray-600 mt-1">{e.school}</p>
                <p className="text-gray-500 text-sm mt-1">{e.year}</p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {e.highlights.map((h, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-medium bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 px-3 py-1.5 rounded-full border border-blue-200 shadow-sm"
                    >
                      ✨ {h}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* ACHIEVEMENTS - enhanced with gradient cards and better hover effects */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
              Achievements
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 mx-auto rounded-full"></div>
            <p className="text-gray-600 mt-4">Recognition for excellence and innovation</p>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {achievements.map((a, i) => (
              <div
                key={i}
                className="group bg-white/60 backdrop-blur-xl border border-amber-100 p-7 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">{a.emoji}</div>
                <h3 className="font-bold text-gray-800 text-xl mb-2">{a.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{a.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 🌟 ASEAN SECTION - enhanced with better layout and animations */}
        <section className="bg-gradient-to-br from-amber-50 via-pink-50 to-purple-50 p-10 md:p-12 rounded-3xl shadow-2xl border border-white/50">

          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-gradient-to-br from-yellow-200 to-amber-200 rounded-xl">
              <SparklesIcon className="w-7 h-7 text-amber-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-700 to-pink-700 bg-clip-text text-transparent">
              ASEAN Digital Awards 2026
            </h2>
          </div>

          <div className="flex items-center gap-2 mb-8">
            <div className="w-12 h-0.5 bg-gradient-to-r from-amber-400 to-pink-400 rounded-full"></div>
            <p className="text-gray-700 text-base font-medium">
              A proud moment representing innovative digital solutions across Southeast Asia.
            </p>
          </div>

          {/* HERO IMAGE (enhanced with overlay gradient and better radius) */}
          <div className="mb-8 relative group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none"></div>
            <img
              src={aseanImages[0]}
              alt="ASEAN Hero"
              className="w-full h-[500px] object-cover rounded-2xl shadow-2xl group-hover:scale-[1.01] transition duration-500"
            />
          </div>

          {/* THUMBNAILS - enhanced with better grid and hover effects */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {aseanImages.slice(1).map((img, i) => (
              <div key={i} className="relative group overflow-hidden rounded-xl shadow-md">
                <img
                  src={img}
                  className="h-48 w-full object-cover transition duration-500 group-hover:scale-110 group-hover:rotate-1"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-300"></div>
              </div>
            ))}
          </div>
          
          {/* Added caption */}
          <p className="text-center text-gray-500 text-sm mt-6 italic">Moments from the ASEAN Digital Awards ceremony</p>
        </section>

        {/* CERTIFICATES - enhanced with modern layout and better presentation */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3">
              Certificates
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full"></div>
            <p className="text-gray-600 mt-4">Professional certifications and achievements</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {certificates.map((c, i) => (
              <div
                key={i}
                className="group bg-white/70 backdrop-blur-xl border-2 border-purple-100 hover:border-purple-300 rounded-2xl p-5 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={c.image}
                    className="rounded-xl w-full h-64 object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-300"></div>
                </div>
                <div className="mt-4 text-center">
                  <p className="text-sm text-purple-600 font-medium">Certificate #{i + 1}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
      
      {/* Footer */}
      <footer className="text-center mt-20 pb-8 text-gray-500 text-sm">
        <p>© 2026 — Built with 💻 and ☕</p>
      </footer>
    </div>
  )
}