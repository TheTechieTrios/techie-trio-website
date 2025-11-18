'use client'

import { motion } from 'framer-motion'
import {
  Megaphone,
  Target,
  TrendingUp,
  Users,
  CheckCircle,
  Zap,
  Globe,
  Heart,
  BarChart3,
  Palette,
  Mail,
  Video,
  Share2,
  Search
} from 'lucide-react'

const promotionServices = [
  {
    icon: Share2,
    title: 'Social Media Marketing',
    description: 'Build engaged communities and drive conversions across all major social platforms',
    features: ['Content Creation', 'Community Management', 'Paid Advertising', 'Analytics & Reporting'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Search,
    title: 'SEO & Content Marketing',
    description: 'Dominate search rankings with strategic content that attracts and converts',
    features: ['Keyword Research', 'Blog Writing', 'Link Building', 'On-Page Optimization'],
    color: 'from-cyan-500 to-blue-500'
  },
  {
    icon: Target,
    title: 'Paid Advertising (PPC)',
    description: 'Maximize ROI with targeted ads on Google, Facebook, Instagram, and LinkedIn',
    features: ['Google Ads', 'Facebook Ads', 'Instagram Campaigns', 'Retargeting'],
    color: 'from-pink-500 to-orange-500'
  },
  {
    icon: Mail,
    title: 'Email Marketing',
    description: 'Nurture leads and drive sales with personalized email campaigns',
    features: ['Newsletter Design', 'Automation', 'Segmentation', 'A/B Testing'],
    color: 'from-green-500 to-teal-500'
  },
  {
    icon: Video,
    title: 'Video Marketing',
    description: 'Engage audiences with compelling video content for social media and ads',
    features: ['Video Production', 'Editing', 'Animation', 'Distribution'],
    color: 'from-orange-500 to-red-500'
  },
  {
    icon: Palette,
    title: 'Brand Design',
    description: 'Create a memorable brand identity that resonates with your audience',
    features: ['Logo Design', 'Brand Guidelines', 'Marketing Materials', 'Packaging'],
    color: 'from-indigo-500 to-purple-500'
  },
]

const promotionChannels = [
  {
    category: 'Digital Channels',
    channels: ['Social Media', 'Search Engines', 'Email', 'Display Ads', 'Video Platforms', 'Mobile Apps']
  },
  {
    category: 'Content Types',
    channels: ['Blog Posts', 'Videos', 'Infographics', 'Podcasts', 'Ebooks', 'Webinars']
  },
  {
    category: 'Platforms',
    channels: ['Facebook', 'Instagram', 'LinkedIn', 'Twitter', 'YouTube', 'TikTok']
  },
  {
    category: 'Ad Networks',
    channels: ['Google Ads', 'Facebook Ads', 'LinkedIn Ads', 'Native Ads', 'Programmatic', 'Affiliate']
  },
]

const benefits = [
  {
    icon: Globe,
    title: 'Unified Brand Message',
    description: 'Consistent messaging across all channels builds trust and brand recognition'
  },
  {
    icon: TrendingUp,
    title: 'Maximum Reach',
    description: 'Connect with your audience wherever they are - online and offline'
  },
  {
    icon: BarChart3,
    title: 'Better ROI',
    description: 'Coordinated campaigns deliver better results than isolated efforts'
  },
  {
    icon: Zap,
    title: 'Faster Growth',
    description: 'Multi-channel approach accelerates brand awareness and customer acquisition'
  },
]

const ourApproach = [
  {
    step: '01',
    title: 'Brand Analysis',
    description: 'Deep dive into your brand, audience, competitors, and market positioning',
    icon: Target
  },
  {
    step: '02',
    title: 'Strategy Development',
    description: 'Create integrated 360° marketing strategy aligned with business goals',
    icon: Palette
  },
  {
    step: '03',
    title: 'Multi-Channel Execution',
    description: 'Launch coordinated campaigns across all relevant channels simultaneously',
    icon: Megaphone
  },
  {
    step: '04',
    title: 'Monitor & Optimize',
    description: 'Track performance, gather insights, and continuously improve results',
    icon: BarChart3
  },
]

export default function AllRoundPromotionPage() {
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">
              All-Round Promotion
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              360-degree marketing solutions that reach your audience everywhere and drive measurable business growth
            </p>
          </motion.div>
        </div>
      </section>

      {/* What is All-Round Promotion */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 bg-gradient-to-r from-purple-600/10 to-cyan-600/10 rounded-2xl border border-purple-500/20"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-gradient-to-br from-purple-600 to-cyan-600 rounded-xl">
                <Megaphone className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-4">What is 360° Marketing?</h2>
                <p className="text-lg text-gray-300 leading-relaxed mb-4">
                  <span className="text-purple-400 font-semibold">All-Round Promotion</span> (also known as 360-degree marketing) is a comprehensive approach that ensures your brand message reaches your target audience through every possible touchpoint - from social media and search engines to email, video, and beyond.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  At The Techie Trio, we create <span className="text-cyan-400">integrated marketing campaigns</span> that deliver consistent messaging across all channels, maximizing your brand's visibility, engagement, and conversion rates while ensuring every marketing dollar works harder for your business.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Promotion Services */}
      <section className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
              Our Promotion Services
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Complete marketing solutions from content creation to campaign execution
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {promotionServices.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative"
                >
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${service.color} rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500`} />
                  <div className="relative p-6 bg-gray-900/90 backdrop-blur-sm rounded-2xl border border-gray-800 hover:border-purple-500/50 transition-all duration-300 h-full">
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${service.color} mb-4`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                    <p className="text-gray-400 text-sm mb-4">{service.description}</p>
                    <div className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Promotion Channels */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
              Marketing Channels & Platforms
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              We promote your brand across all relevant channels for maximum impact
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {promotionChannels.map((group, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6 bg-gray-900/50 rounded-xl border border-gray-800 hover:border-purple-500/50 transition-colors"
              >
                <h3 className="text-xl font-bold mb-4 text-purple-400">{group.category}</h3>
                <ul className="space-y-2">
                  {group.channels.map((channel, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                      {channel}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
              Our 360° Approach
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A systematic process for creating and executing integrated marketing campaigns
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ourApproach.map((process, index) => {
              const Icon = process.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-2xl blur opacity-30" />
                  <div className="relative p-6 bg-gray-900/90 backdrop-blur-sm rounded-2xl border border-gray-800 text-center">
                    <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-purple-600 to-cyan-600 mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="text-4xl font-bold text-purple-400/30 mb-2">{process.step}</div>
                    <h3 className="text-xl font-bold mb-3">{process.title}</h3>
                    <p className="text-gray-400 text-sm">{process.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
              Benefits of All-Round Promotion
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-purple-600 to-cyan-600 mb-4">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
                  <p className="text-gray-400 text-sm">{benefit.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why The Techie Trio */}
      <section className="py-20 px-6  ">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
              The Techie Trio Advantage
            </h2>
            <div className="space-y-6 text-gray-300">
              <p className="text-lg leading-relaxed">
                Unlike single-channel marketing agencies, The Techie Trio provides <span className="text-purple-400 font-semibold">true 360-degree promotion</span> by handling everything from creative design to content creation, campaign execution, and performance tracking - all under one roof.
              </p>
              <p className="text-lg leading-relaxed">
                Our integrated approach ensures your brand message is <span className="text-cyan-400">consistent, compelling, and converting</span> across every touchpoint. We don't just run campaigns - we build complete marketing ecosystems that work together to amplify your brand's reach and impact.
              </p>
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="p-6 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-xl border border-purple-500/20 text-center">
                  <Users className="w-10 h-10 mx-auto mb-3 text-purple-400" />
                  <h3 className="font-bold mb-2">Expert Team</h3>
                  <p className="text-sm text-gray-400">Specialists in every marketing discipline</p>
                </div>
                <div className="p-6 bg-gradient-to-r from-cyan-600/10 to-blue-600/10 rounded-xl border border-cyan-500/20 text-center">
                  <BarChart3 className="w-10 h-10 mx-auto mb-3 text-cyan-400" />
                  <h3 className="font-bold mb-2">Data-Driven</h3>
                  <p className="text-sm text-gray-400">Decisions based on real analytics</p>
                </div>
                <div className="p-6 bg-gradient-to-r from-pink-600/10 to-orange-600/10 rounded-xl border border-pink-500/20 text-center">
                  <Heart className="w-10 h-10 mx-auto mb-3 text-pink-400" />
                  <h3 className="font-bold mb-2">Results-Focused</h3>
                  <p className="text-sm text-gray-400">Measured success and ROI</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      {/* CTA */}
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
                Ready to Amplify Your Brand?
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                Let The Techie Trio create a comprehensive 360° marketing strategy that drives real, measurable results
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full font-semibold text-lg hover:scale-105 transition-transform hover:shadow-lg hover:shadow-purple-500/50"
                >
                  Start Your Campaign
                </a>
                <a
                  href="/portfolio"
                  className="px-8 py-4 border-2 border-purple-500/50 rounded-full font-semibold text-lg hover:bg-purple-500/10 transition-all"
                >
                  View Our Work
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  )
}
