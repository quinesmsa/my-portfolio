import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-white/80 backdrop-blur-sm border-t border-pink-200">
      <div className="container mx-auto px-6 py-8 text-center">
        <div className="flex justify-center space-x-6 mb-4">
          {[
            { name: 'GitHub', url: 'https://github.com/quinesmsa', emoji: '💫' },
            { name: 'LinkedIn', url: '#', emoji: '✨' },
            { name: 'Instagram', url: '#', emoji: '🌸' }
          ].map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-pink-500 transition-colors flex items-center text-sm"
            >
              <span className="mr-1">{social.emoji}</span>
              {social.name}
            </a>
          ))}
        </div>
        <p className="text-gray-500 text-sm">
          Made with 💖 by Ma Sophia Angela Quines • © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}