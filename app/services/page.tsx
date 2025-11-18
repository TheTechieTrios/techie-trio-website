'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Video,
  Film,
  Edit,
  Palette,
  Globe,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Star,
  Instagram
} from 'lucide-react'

// Popular services to highlight
const popularServices = [
  {
    id: 'insta-3month',
    name: '3-Month Instagram Management',
    price: '₹40,000',
    description: 'Complete Instagram management with daily posting, content creation, and growth strategy',
    features: ['Daily posting', 'Content creation', 'Story management', 'Growth analytics'],
    icon: Instagram,
    color: 'from-pink-500 to-purple-500'
  },
  {
    id: '10-reel-package',
    name: '10 Reel Package',
    price: '₹9,999',
    description: 'Professional shoot + edit for 10 trending reels - best value package',
    features: ['10 complete reels', 'Professional shooting', 'Trending edits', 'Social media ready'],
    icon: Video,
    color: 'from-purple-500 to-cyan-500'
  },
  {
    id: 'multipage-web',
    name: 'Multi-Page Website',
    price: '₹4,000-₹8,000',
    description: 'Custom responsive website with SEO optimization and modern design',
    features: ['Responsive design', 'SEO optimized', 'CMS integration', 'Contact forms'],
    icon: Globe,
    color: 'from-cyan-500 to-blue-500'
  }
]

const serviceCategories = [
  {
    id: 'video-production',
    icon: Video,
    title: 'Video & Reel Production',
    description: 'Professional video production services from short reels to full-length promotional content',
    color: 'from-purple-500 to-pink-500',
    services: [
      { id: 'promo-video', name: 'Promotion Video (5-12 minutes)', price: '₹1,500', features: ['Professional shooting', 'Color grading', 'Music & transitions'] },
      { id: 'promo-reel', name: 'Promotion Reel (20-45 seconds)', price: '₹1,000', features: ['Trending formats', 'Fast-paced editing', 'Social media ready'] },
      { id: 'cinematic-reel', name: 'Cinematic Reels', price: '₹1,000', features: ['Cinematic shots', 'Professional color', 'Story-driven'] },
      { id: 'pre-wedding', name: 'Pre-Wedding Shoots', price: '₹15,000', features: ['Full day coverage', 'Multiple locations', '50+ edited photos'] },
      { id: '10-reel-package', name: '10 Reel Package (Shoot + Edit)', price: '₹9,999', popular: true, features: ['10 complete reels', 'Shooting included', 'Best value package'] },
      { id: 'youtube-package', name: 'YouTube Package', price: '₹12,000', features: ['3 long videos', '10 shorts', 'Thumbnails included'] }
    ]
  },
  {
    id: 'editing',
    icon: Edit,
    title: 'Editing Services',
    description: 'Professional video editing services for content you\'ve already shot',
    color: 'from-cyan-500 to-blue-500',
    services: [
      { id: 'short-edit', name: 'Short Video Editing (30s-1min)', price: '₹800', features: ['Quick turnaround', 'Professional cuts', 'Music & effects'] },
      { id: 'long-edit', name: 'Long Video Editing (10-20 min)', price: '₹1,500', features: ['Detailed editing', 'Color correction', 'Audio enhancement'] }
    ]
  },
  {
    id: 'design',
    icon: Palette,
    title: 'Design & Branding',
    description: 'Creative design solutions for all your branding and marketing needs',
    color: 'from-pink-500 to-orange-500',
    services: [
      { id: 'poster', name: 'Poster Layouts', price: '₹700', features: ['Custom design', 'Print ready', 'Multiple formats'] },
      { id: 'thumbnail', name: 'Thumbnails', price: '₹700', features: ['YouTube ready', 'Eye-catching design', 'Fast delivery'] },
      { id: 'pamphlet', name: 'Pamphlets / Poster Design', price: '₹900', features: ['Professional design', 'Brand aligned', 'Print & digital'] },
      { id: 'menu', name: 'Menu Designs', price: '₹800', features: ['Restaurant menus', 'Multiple pages', 'Print ready'] },
      { id: 'logo', name: 'Logo Design', price: '₹500', features: ['Original concepts', 'Multiple revisions', 'All formats'] },
      { id: 'visiting-card', name: 'Visiting Card Design', price: '₹900-₹1,500', features: ['Premium designs', 'Both sides', 'Print specs included'] },
      { id: 'presentation', name: 'Presentation Design', price: '₹5,000', features: ['Professional slides', 'Custom graphics', 'Brand consistency'] },
      { id: 'carousel', name: 'Carousel Video (8 photos)', price: '₹2,000', features: ['Smooth transitions', 'Music sync', 'Social media ready'] }
    ]
  },
  {
    id: 'web-app',
    icon: Globe,
    title: 'Web & App Development',
    description: 'Custom websites and mobile applications built with modern technologies',
    color: 'from-green-500 to-teal-500',
    services: [
      { id: 'portfolio-web', name: 'Portfolio Website', price: '₹1,500', features: ['Responsive design', '3-5 pages', 'Contact form'] },
      { id: 'multipage-web', name: 'Multi-Page Website', price: '₹4,000-₹8,000', features: ['Custom design', 'SEO optimized', 'CMS integration'] },
      { id: 'ecommerce', name: 'E-Commerce Website', price: '₹15,000', note: 'Domain price not included', features: ['Product management', 'Payment gateway', 'Admin dashboard'] },
      { id: 'app-dev', name: 'App Development', price: '₹15,000-₹20,000', features: ['iOS & Android', 'Custom features', 'Backend included'] }
    ]
  },
  {
    id: 'social-ads',
    icon: TrendingUp,
    title: 'Social Media & Ads Management',
    description: 'Complete social media management and advertising services to grow your brand',
    color: 'from-orange-500 to-red-500',
    services: [
      { id: 'meta-ads', name: 'Meta Ads Management', price: '₹2,000/week', note: '+ Ad spend', features: ['Facebook & Instagram', 'Campaign setup', 'Performance tracking'] },
      { id: 'google-ads', name: 'Google Ads Management', price: '₹2,000', note: 'Ad spend extra', features: ['Search campaigns', 'Display ads', 'ROI optimization'] },
      { id: 'insta-3month', name: '3-Month Instagram Management', price: '₹40,000', popular: true, features: ['Daily posting', 'Content creation', 'Growth strategy', 'Reports'] },
      { id: 'insta-1month', name: '1-Month Instagram Management', price: '₹18,000', features: ['Daily content', 'Story management', 'Engagement', 'Basic analytics'] }
    ]
  }
]

export default function ServicesPage() {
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
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/20 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-gray-300">Complete Digital Solutions</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">
              Our Services & Pricing
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Transparent pricing for all our professional services — from video production to web development and social media management
            </p>
          </motion.div>
        </div>
      </section>

      {/* Popular Services Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30">
              <Star className="w-4 h-4 text-pink-400" />
              <span className="text-sm font-semibold text-pink-400">Most Popular</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-purple-400">
              Popular Services
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Our most requested services chosen by hundreds of satisfied clients
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {popularServices.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="group relative"
                >
                  {/* Popular Star */}
                  <div className="absolute -top-3 -right-3 z-10">
                    <div className="p-2 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full shadow-lg">
                      <Star className="w-4 h-4 fill-current" />
                    </div>
                  </div>

                  {/* Card Glow */}
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${service.color} rounded-2xl blur opacity-40 group-hover:opacity-70 transition duration-500`} />
                  
                  {/* Card Content */}
                  <div className="relative p-8 bg-gray-900/90 backdrop-blur-sm rounded-2xl border border-pink-500/50 hover:border-pink-500 transition-all duration-300 h-full flex flex-col">
                    <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${service.color} mb-4 w-fit`}>
                      <Icon className="w-8 h-8" />
                    </div>

                    <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                    <div className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-purple-400 mb-3">
                      {service.price}
                    </div>
                    <p className="text-gray-400 text-sm mb-4">{service.description}</p>

                    <ul className="space-y-2 mb-6 flex-1">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-400">
                          <CheckCircle className="w-4 h-4 text-pink-500 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Link href={`/book-service?service=${service.id}`}>
                      <button className="w-full px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg font-semibold hover:scale-105 transition-transform hover:shadow-lg hover:shadow-pink-500/50 flex items-center justify-center gap-2">
                        Book Now
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </Link>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* All Services Categories */}
      {serviceCategories.map((category, categoryIndex) => {
        const Icon = category.icon
        return (
          <section 
            key={category.id} 
            id={category.id}
            className={`py-20 px-6 ${categoryIndex % 2 === 0 ? 'bg-black' : 'bg-gradient-to-b from-black to-gray-900'}`}
          >
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-12"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color}`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
                      {category.title}
                    </h2>
                    <p className="text-gray-400 mt-1">{category.description}</p>
                  </div>
                </div>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.services.map((service, index) => (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="group relative"
                  >
                    {service.popular && (
                      <div className="absolute -top-3 -right-3 z-10">
                        <div className="px-3 py-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full text-xs font-bold shadow-lg">
                          Popular
                        </div>
                      </div>
                    )}

                    <div className={`absolute -inset-0.5 bg-gradient-to-r ${category.color} rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-500`} />
                    
                    <div className="relative p-6 bg-gray-900/90 backdrop-blur-sm rounded-xl border border-gray-800 hover:border-purple-500/50 transition-all duration-300 h-full flex flex-col">
                      <h3 className="text-lg font-bold mb-2 text-white">{service.name}</h3>
                      
                      <div className="mb-4">
                        <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
                          {service.price}
                        </div>
                        {service.note && (
                          <p className="text-xs text-gray-500 mt-1">{service.note}</p>
                        )}
                      </div>

                      <ul className="space-y-2 mb-4 flex-1">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-400">
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <Link href={`/book-service?service=${service.id}`}>
                        <button className="w-full px-4 py-2 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 border border-purple-500/50 rounded-lg font-semibold hover:bg-purple-600/30 transition-all flex items-center justify-center gap-2 group-hover:scale-105">
                          Book Now
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )
      })}

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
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
                Ready to Get Started?
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                Choose your services and let's bring your vision to life with professional quality and transparent pricing
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/book-service">
                  <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full font-semibold text-lg hover:scale-105 transition-transform hover:shadow-lg hover:shadow-purple-500/50 flex items-center gap-2">
                    Book Services Now
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </Link>
                <Link href="/contact">
                  <button className="px-8 py-4 border-2 border-purple-500/50 rounded-full font-semibold text-lg hover:bg-purple-500/10 transition-all">
                    Contact Us
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  )
}
