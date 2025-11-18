'use client'

import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  Search, 
  Share2, 
  Target, 
  BarChart3, 
  Zap,
  CheckCircle,
  Code,
  Brain,
  Rocket
} from 'lucide-react'

const algorithmTypes = [
  {
    icon: Search,
    title: 'Search Engine Algorithms',
    description: 'Google and other search engines use complex algorithms to rank websites based on relevance, quality, and user experience',
    features: ['SEO Optimization', 'Keyword Strategy', 'Content Ranking', 'Site Structure'],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Share2,
    title: 'Social Media Algorithms',
    description: 'Platforms like Instagram, Facebook, and TikTok use algorithms to determine what content appears in user feeds',
    features: ['Content Visibility', 'Engagement Boost', 'Audience Targeting', 'Post Timing'],
    color: 'from-pink-500 to-purple-500'
  },
  {
    icon: Target,
    title: 'Ad Serving Algorithms',
    description: 'Digital advertising platforms optimize ad delivery to reach the right audience at the right time',
    features: ['Audience Targeting', 'Bid Optimization', 'ROI Maximization', 'Performance Tracking'],
    color: 'from-orange-500 to-red-500'
  },
  {
    icon: Brain,
    title: 'Recommendation Algorithms',
    description: 'AI-powered systems suggest products, content, and services based on user behavior and preferences',
    features: ['Personalization', 'User Behavior', 'Product Matching', 'Conversion Boost'],
    color: 'from-green-500 to-teal-500'
  },
]

const howWeHelp = [
  {
    icon: TrendingUp,
    title: 'Algorithm Optimization',
    description: 'We optimize your content and campaigns to work with algorithms, not against them, maximizing visibility and engagement.'
  },
  {
    icon: BarChart3,
    title: 'Data-Driven Strategy',
    description: 'Using analytics and insights, we develop strategies that align with how algorithms prioritize and distribute content.'
  },
  {
    icon: Zap,
    title: 'Performance Monitoring',
    description: 'Continuous tracking and adjustment ensure your content stays optimized as algorithms evolve and change.'
  },
]

const keyFactors = [
  { factor: 'Engagement Rate', description: 'Likes, comments, shares, and saves signal content quality to algorithms' },
  { factor: 'Content Relevance', description: 'How well your content matches user interests and search intent' },
  { factor: 'Posting Consistency', description: 'Regular posting helps algorithms recognize your account as active and reliable' },
  { factor: 'User Experience', description: 'Page speed, mobile-friendliness, and site structure impact rankings' },
  { factor: 'Timeliness', description: 'Fresh, recent content is often prioritized over older posts' },
  { factor: 'Quality Signals', description: 'Backlinks, domain authority, and content depth matter for SEO' },
]

export default function AlgorithmsPage() {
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
              Understanding Digital Algorithms
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Master the algorithms that control your digital success and learn how The Techie Trio optimizes your presence across all platforms
            </p>
          </motion.div>
        </div>
      </section>

      {/* What Are Algorithms */}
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
                <Code className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-4">What Are Digital Algorithms?</h2>
                <p className="text-lg text-gray-300 leading-relaxed mb-4">
                  Digital algorithms are <span className="text-purple-400 font-semibold">mathematical formulas and rules</span> that platforms use to determine which content to show to users, when to show it, and how prominently to display it.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  These algorithms analyze user behavior, engagement patterns, content quality, and hundreds of other factors to create personalized experiences that keep users engaged while helping businesses reach their target audiences.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Types of Algorithms */}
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
              Types of Digital Algorithms
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Different platforms use different algorithms to serve their unique purposes
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {algorithmTypes.map((type, index) => {
              const Icon = type.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative"
                >
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${type.color} rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500`} />
                  <div className="relative p-8 bg-gray-900/90 backdrop-blur-sm rounded-2xl border border-gray-800 hover:border-purple-500/50 transition-all duration-300">
                    <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${type.color} mb-4`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{type.title}</h3>
                    <p className="text-gray-400 mb-6">{type.description}</p>
                    <div className="space-y-2">
                      {type.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                          <CheckCircle className="w-4 h-4 text-green-500" />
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

      {/* Key Ranking Factors */}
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
              Key Algorithmic Factors
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              What algorithms look for when ranking and distributing content
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {keyFactors.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6 bg-gray-900/50 rounded-xl border border-gray-800 hover:border-purple-500/50 transition-colors"
              >
                <h3 className="text-lg font-bold mb-2 text-purple-400">{item.factor}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Help */}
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
              How The Techie Trio Helps
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Our algorithm optimization services ensure your content gets maximum visibility
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {howWeHelp.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center p-6"
                >
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-purple-600 to-cyan-600 mb-4">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-400">{service.description}</p>
                </motion.div>
              )
            })}
          </div>

          {/* Our Services */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 bg-gradient-to-r from-purple-600/10 to-cyan-600/10 rounded-2xl border border-purple-500/20"
          >
            <h3 className="text-2xl font-bold mb-6 text-center">What We Offer</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Rocket className="w-5 h-5 text-purple-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">SEO Optimization</h4>
                    <p className="text-sm text-gray-400">Rank higher on Google with algorithm-friendly content and technical optimization</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Rocket className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Social Media Strategy</h4>
                    <p className="text-sm text-gray-400">Create content that algorithms love and audiences engage with</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Rocket className="w-5 h-5 text-pink-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Content Optimization</h4>
                    <p className="text-sm text-gray-400">Format and structure content for maximum algorithmic visibility</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Rocket className="w-5 h-5 text-orange-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Ad Campaign Management</h4>
                    <p className="text-sm text-gray-400">Leverage ad algorithms to maximize ROI and reach your ideal customers</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Rocket className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Analytics & Reporting</h4>
                    <p className="text-sm text-gray-400">Track algorithm performance and adjust strategies for continuous improvement</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Rocket className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Algorithm Updates</h4>
                    <p className="text-sm text-gray-400">Stay ahead of changes with our monitoring and adaptation services</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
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
                Ready to Beat the Algorithm?
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                Let The Techie Trio optimize your digital presence for maximum visibility, engagement, and growth
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/services"
                  className="px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full font-semibold text-lg hover:scale-105 transition-transform hover:shadow-lg hover:shadow-purple-500/50"
                >
                  View Our Services
                </a>
                <a
                  href="/contact"
                  className="px-8 py-4 border-2 border-purple-500/50 rounded-full font-semibold text-lg hover:bg-purple-500/10 transition-all"
                >
                  Get Started Today
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  )
}
