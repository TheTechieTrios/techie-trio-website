import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'



export const metadata: Metadata = {
  title: 'The Techie Trio | Digital Creation Agency',
  description: 'Where Curiosity Meets Creativity',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
<html lang="en" className="dark">
      <body className="bg-black text-white">
        <Navbar />
        <div className="pt-20">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  )
}
