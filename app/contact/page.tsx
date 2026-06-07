'use client'

import { useState } from 'react'
import { 
  EnvelopeIcon, 
  PhoneIcon, 
  MapPinIcon,
  PaperAirplaneIcon,
  HeartIcon
} from '@heroicons/react/24/outline'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      console.log('Form submitted:', formData)
      setIsSubmitting(false)
      alert('Thank you for your message! I\'ll get back to you soon. 💖')
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 2000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const contactInfo = [
    {
      icon: EnvelopeIcon,
      title: 'Email',
      value: 'quinesmsamain@gmail.com',
      link: 'mailto:quinesmsamain@gmail.com',
      emoji: '📧'
    },
    {
      icon: PhoneIcon,
      title: 'Phone',
      value: '+63 993 641 5718',
      link: 'tel:+639936415718',
      emoji: '📱'
    },
    {
      icon: MapPinIcon,
      title: 'Location',
      value: 'Davao City, Philippines',
      link: '#',
      emoji: '📍'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50 pt-20">
      <div className="relative z-10 container mx-auto px-6 py-20">
        
        {/* Header */}
        <section className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            Let's <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Connect</span> 💕
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            I'd love to hear from you! Let's create something beautiful together ✨
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* Contact Information */}
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-sm border border-pink-200 rounded-3xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <HeartIcon className="w-6 h-6 text-pink-500 mr-3" />
                Let's Chat! 💬
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                I'm always excited to collaborate on new projects and discuss creative ideas. 
                Whether you have a question or just want to say hello, I'd be delighted to connect with you!
              </p>

              {/* Contact Info */}
              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    className="flex items-center space-x-4 p-4 rounded-2xl bg-pink-50 hover:bg-pink-100 transition-all group border border-pink-200"
                  >
                    <div className="p-3 bg-gradient-to-r from-pink-400 to-rose-400 rounded-xl group-hover:scale-110 transition-transform shadow-lg">
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-gray-500 text-sm font-medium">{item.title}</div>
                      <div className="text-gray-800 font-semibold">{item.value}</div>
                    </div>
                    <div className="text-xl">{item.emoji}</div>
                  </a>
                ))}
              </div>

              {/* Social Links */}
              <div className="mt-8 pt-6 border-t border-pink-200">
                <h3 className="text-gray-800 font-semibold mb-4 flex items-center">
                  Follow My Journey 🌸
                </h3>
                <div className="flex space-x-3">
                  {[
                    { name: 'GitHub', url: 'https://github.com/quinesmsa', emoji: '💫', color: 'bg-gray-100 hover:bg-gray-200 text-gray-700' },
                    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/quinesmsa/', emoji: '✨', color: 'bg-blue-100 hover:bg-blue-200 text-blue-700' },
                    { name: 'Instagram', url: 'https://www.instagram.com/quinesmsa/', emoji: '🌸', color: 'bg-pink-100 hover:bg-pink-200 text-pink-700' }
                  ].map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center px-4 py-2 rounded-xl font-medium transition-all ${social.color} border`}
                    >
                      <span className="mr-2">{social.emoji}</span>
                      {social.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/80 backdrop-blur-sm border border-purple-200 rounded-3xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <PaperAirplaneIcon className="w-6 h-6 text-purple-500 mr-3" />
              Send Me a Message ✉️
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-600 mb-2">
                    Your Beautiful Name 🌸
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border border-pink-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all shadow-sm"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-600 mb-2">
                    Email Address 💌
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border border-pink-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all shadow-sm"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-600 mb-2">
                  Subject 💫
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border border-pink-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all shadow-sm"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-600 mb-2">
                  Your Message ✨
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border border-pink-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all shadow-sm resize-none"
                  placeholder="Tell me about your project or just say hello..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 px-6 rounded-xl font-semibold hover:shadow-xl hover:shadow-pink-500/30 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message 💖
                    <PaperAirplaneIcon className="w-5 h-5 ml-2" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}