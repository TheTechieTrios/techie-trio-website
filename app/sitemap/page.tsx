'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Home, Info, Briefcase, FolderOpen, Mail, FileText, Shield, Cookie } from 'lucide-react'

const sitemapSections = [
  {
    title: 'Main Pages',
    icon: Home,
    links: [
      { name: 'Home', url: '/' },
      { name: 'About Us', url: '/about' },
      { name: 'Services', url: '/services' },
      { name: 'Portfolio', url: '/portfolio' },
      { name: 'Contact', url: '/contact' },
    ]
  },
  {
    title: 'Services',
    icon: Briefcase,
    links: [
      { name: 'Web Development', url: '/services#web' },
      { name: 'App Development', url: '/services#app' },
      { name: 'Branding', url: '/services#branding' },
      { name: 'Video Production', url: '/services#video' },
      { name: '3D Design', url: '/services#3d' },
    ]
  },
  {
    title: 'Legal',
    icon: Shield,
    links: [
      { name: 'Privacy Policy', url: '/privacy' },
      { name: 'Terms of Service', url: '/terms' },
      { name: 'Cookie Policy', url: '/cookies' },
    ]
  },
]

export default function SitemapPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
              Sitemap
            </h1>
            <p className="text-gray-400 text-lg">
              Navigate through all pages of The Techie Trio website
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sitemapSections.map((section, index) => {
              const Icon = section.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="p-6 bg-gray-900/50 rounded-2xl border border-gray-800 hover:border-purple-500/50 transition-all"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-gradient-to-br from-purple-600 to-cyan-600 rounded-lg">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="text-xl font-bold">{section.title}</h2>
                  </div>
                  <ul className="space-y-3">
                    {section.links.map((link, idx) => (
                      <li key={idx}>
                        <Link
                          href={link.url}
                          className="text-gray-400 hover:text-purple-400 transition-colors flex items-center gap-2 group"
                        >
                          <span className="w-1.5 h-1.5 bg-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
