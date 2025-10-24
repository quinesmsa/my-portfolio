import './globals.css'
import { Inter } from 'next/font/google'
import Header from '../components/Header'
import Footer from '../components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Ma Sophia Angela - Portfolio',
  description: 'Creative IT student with a passion for beautiful design and elegant code',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}