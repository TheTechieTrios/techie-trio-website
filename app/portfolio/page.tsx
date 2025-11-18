'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'
import Link from 'next/link'
import { ExternalLink, Play } from 'lucide-react'

const categories = ['All', 'Web Design', 'App Development', 'Branding', 'Video Production', '3D Design']

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    category: 'Web Design',
    image: '/portfolio/project1.jpg',
    description: 'Modern online store with seamless checkout experience',
    tags: ['Next.js', 'Tailwind', 'Stripe'],
    link: '#',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 2,
    title: 'Fitness Tracking App',
    category: 'App Development',
    image: '/portfolio/project2.jpg',
    description: 'Mobile app for tracking workouts and nutrition',
    tags: ['React Native', 'Firebase', 'TypeScript'],
    link: '#',
    color: 'from-green-500 to-teal-500'
  },
  {
    id: 3,
    title: 'Brand Identity Design',
    category: 'Branding',
    image: '/portfolio/project3.jpg',
    description: 'Complete brand identity for tech startup',
    tags: ['Logo Design', 'Brand Guidelines', 'Print'],
    link: '#',
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 4,
    title: 'Corporate Video',
    category: 'Video Production',
    image: '/portfolio/project4.jpg',
    description: 'Professional promotional video for enterprise client',
    tags: ['Cinematography', 'Editing', 'Motion Graphics'],
    link: '#',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 5,
    title: '3D Product Showcase',
    category: '3D Design',
    image: '/portfolio/project5.jpg',
    description: 'Interactive 3D product visualization',
    tags: ['Three.js', 'WebGL', 'Blender'],
    link: '#',
    color: 'from-purple-500 to-indigo-500'
  },
  {
    id: 6,
    title: 'Real Estate Website',
    category: 'Web Design',
    image: '/portfolio/project6.jpg',
    description: 'Luxury property listing platform',
    tags: ['Next.js', 'CMS', 'SEO'],
    link: '#',
    color: 'from-cyan-500 to-blue-500'
  },
  {
    id: 7,
    title: 'Food Delivery App',
    category: 'App Development',
    image: '/portfolio/project7.jpg',
    description: 'Restaurant ordering and delivery platform',
    tags: ['Flutter', 'Maps API', 'Payment Gateway'],
    link: '#',
    color: 'from-amber-500 to-orange-500'
  },
  {
    id: 8,
    title: 'Fashion Brand Identity',
    category: 'Branding',
    image: '/portfolio/project8.jpg',
    description: 'Elegant branding for boutique fashion label',
    tags: ['Visual Identity', 'Packaging', 'Photography'],
    link: '#',
    color: 'from-pink-500 to-rose-500'
  },
  {
    id: 9,
    title: 'Product Launch Video',
    category: 'Video Production',
    image: '/portfolio/project9.jpg',
    description: 'Dynamic product reveal video campaign',
    tags: ['Animation', '3D', 'Sound Design'],
    link: '#',
    color: 'from-violet-500 to-purple-500'
  },
  {
    id: 10,
    title: 'Virtual Showroom',
    category: '3D Design',
    image: '/portfolio/project10.jpg',
    description: 'Immersive 3D virtual exhibition space',
    tags: ['Unity', 'VR', 'Interactive'],
    link: '#',
    color: 'from-indigo-500 to-blue-500'
  },
  {
    id: 11,
    title: 'SaaS Dashboard',
    category: 'Web Design',
    image: '/portfolio/project11.jpg',
    description: 'Analytics dashboard for business intelligence',
    tags: ['React', 'Charts', 'Data Viz'],
    link: '#',
    color: 'from-teal-500 to-green-500'
  },
  {
    id: 12,
    title: 'Health & Wellness App',
    category: 'App Development',
    image: '/portfolio/project12.jpg',
    description: 'Mental health and meditation mobile app',
    tags: ['Swift', 'HealthKit', 'Push Notifications'],
    link: '#',
    color: 'from-emerald-500 to-teal-500'
  },
]

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeCategory)

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] bg-[size:50px_50px]" />

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">
              Our Portfolio
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Explore our collection of innovative projects and successful collaborations that showcase our expertise
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="py-8 px-6 sticky top-20 z-40 bg-black/80 backdrop-blur-md border-b border-purple-500/20">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-lg shadow-purple-500/50'
                    : 'bg-gray-800/50 text-gray-400 hover:bg-gray-800 hover:text-white border border-gray-700'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative"
              >
                {/* Card glow effect */}
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${project.color} rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500`} />
                
                {/* Card content */}
                <div className="relative bg-gray-900/90 backdrop-blur-sm rounded-2xl border border-gray-800 overflow-hidden hover:border-purple-500/50 transition-all duration-300">
                  {/* Project Image */}
                  <div className="relative h-64 bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden">
                    {/* Placeholder gradient - replace with actual images */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20`} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-6xl font-bold text-white/5">
                        {project.id}
                      </div>
                    </div>
                    
                    {/* Uncomment when you have actual images */}
                    {/* <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    /> */}
                    
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="flex gap-3">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </a>
                        <button className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors">
                          <Play className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Category badge */}
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs font-medium border border-white/10">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 transition-all">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-800/50 rounded-full text-xs text-gray-400 border border-gray-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* No results message */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-gray-500 text-lg">No projects found in this category</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '150+', label: 'Projects Completed' },
              { value: '50+', label: 'Happy Clients' },
              { value: '15+', label: 'Awards Won' },
              { value: '98%', label: 'Satisfaction Rate' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="relative p-12 rounded-3xl bg-gradient-to-r from-purple-600/10 to-cyan-600/10 border border-purple-500/20 overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:30px_30px]" />
            
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Have a Project in Mind?
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                Let's collaborate and create something extraordinary together
              </p>
              <Link href="/services">
                <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full font-semibold text-lg hover:scale-105 transition-transform hover:shadow-lg hover:shadow-purple-500/50">
                  Start Your Project
                </button>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  )
}
