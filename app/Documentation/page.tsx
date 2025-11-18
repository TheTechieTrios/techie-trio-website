'use client'

import { motion } from 'framer-motion'
import { 
  FileText, 
  Code, 
  BookOpen, 
  Layers,
  CheckCircle,
  Zap,
  Users,
  Target,
  GitBranch,
  Search,
  Edit,
  Shield
} from 'lucide-react'

const documentationTypes = [
  {
    icon: Code,
    title: 'Technical Documentation',
    description: 'Comprehensive API docs, code comments, architecture guides, and developer documentation for your software projects',
    deliverables: ['API Reference', 'Code Documentation', 'System Architecture', 'Database Schema'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: BookOpen,
    title: 'User Documentation',
    description: 'Easy-to-follow user guides, tutorials, FAQs, and help centers that empower your customers to use your products',
    deliverables: ['User Manuals', 'Quick Start Guides', 'Video Tutorials', 'FAQ Knowledge Base'],
    color: 'from-cyan-500 to-blue-500'
  },
  {
    icon: Layers,
    title: 'Project Documentation',
    description: 'Complete project specs, requirements, roadmaps, and workflow documentation for effective team collaboration',
    deliverables: ['Requirements Docs', 'Project Plans', 'Process Workflows', 'Sprint Documentation'],
    color: 'from-pink-500 to-orange-500'
  },
  {
    icon: FileText,
    title: 'Process Documentation',
    description: 'Standard operating procedures, best practices, and internal processes that ensure consistency across your organization',
    deliverables: ['SOPs', 'Best Practices', 'Training Materials', 'Onboarding Guides'],
    color: 'from-green-500 to-teal-500'
  },
]

const benefits = [
  {
    icon: Users,
    title: 'Better Collaboration',
    description: 'Clear documentation helps teams work together efficiently with shared understanding'
  },
  {
    icon: Zap,
    title: 'Faster Onboarding',
    description: 'New team members get up to speed quickly with comprehensive documentation'
  },
  {
    icon: Target,
    title: 'Reduced Support Load',
    description: 'Well-documented products mean fewer support tickets and customer questions'
  },
  {
    icon: Shield,
    title: 'Knowledge Preservation',
    description: 'Critical information stays accessible even when team members leave'
  },
]

const ourApproach = [
  {
    step: '01',
    title: 'Discovery & Analysis',
    description: 'We analyze your project, audience, and documentation needs to create a tailored plan',
    icon: Search
  },
  {
    step: '02',
    title: 'Content Creation',
    description: 'Our technical writers create clear, accurate, and engaging documentation',
    icon: Edit
  },
  {
    step: '03',
    title: 'Review & Validation',
    description: 'Subject matter experts review for technical accuracy and completeness',
    icon: CheckCircle
  },
  {
    step: '04',
    title: 'Maintenance & Updates',
    description: 'Ongoing updates to keep documentation current as your product evolves',
    icon: GitBranch
  },
]

const features = [
  'Clear, concise writing',
  'Visual diagrams & screenshots',
  'Code examples & snippets',
  'Version control integration',
  'Search-optimized content',
  'Multi-format delivery',
  'Interactive tutorials',
  'Regular updates',
]

const documentationStandards = [
  { standard: 'Markdown', description: 'Clean, version-controlled documentation' },
  { standard: 'HTML/CSS', description: 'Custom web-based documentation sites' },
  { standard: 'PDF', description: 'Professional downloadable guides' },
  { standard: 'Video', description: 'Visual tutorials and walkthroughs' },
  { standard: 'Interactive', description: 'Live demos and code playgrounds' },
  { standard: 'API Specs', description: 'OpenAPI, Swagger, Postman collections' },
]

export default function DocumentationPage() {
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
              Professional Documentation Services
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Crystal-clear documentation that empowers users, supports developers, and drives product success
            </p>
          </motion.div>
        </div>
      </section>

      {/* What is Documentation */}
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
                <BookOpen className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-4">Why Documentation Matters</h2>
                <p className="text-lg text-gray-300 leading-relaxed mb-4">
                  <span className="text-purple-400 font-semibold">Documentation</span> is the foundation of successful software development and product adoption. It bridges the gap between creators and users, ensuring everyone understands how to build, use, and maintain your products effectively.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  At The Techie Trio, we create <span className="text-cyan-400">comprehensive, accessible, and maintainable documentation</span> that serves developers, end-users, and stakeholders alike—reducing confusion, accelerating adoption, and ensuring long-term project success.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Documentation Types */}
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
              Documentation Services We Provide
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Comprehensive documentation solutions for every aspect of your digital products
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {documentationTypes.map((type, index) => {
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
                  <div className="relative p-8 bg-gray-900/90 backdrop-blur-sm rounded-2xl border border-gray-800 hover:border-purple-500/50 transition-all duration-300 h-full">
                    <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${type.color} mb-4`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{type.title}</h3>
                    <p className="text-gray-400 mb-6">{type.description}</p>
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-purple-400 mb-3">Deliverables:</p>
                      {type.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>{item}</span>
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

      {/* Our Approach */}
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
              Our Documentation Process
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A systematic approach to creating documentation that truly serves its purpose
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
              Benefits of Quality Documentation
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Why investing in documentation pays dividends
            </p>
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

      {/* Features & Standards */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Features */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
                Documentation Features
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    className="flex items-center gap-2 text-sm text-gray-300"
                  >
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span>{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Standards */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
                Formats & Standards
              </h2>
              <div className="space-y-4">
                {documentationStandards.map((standard, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    className="p-4 bg-gray-900/50 rounded-lg border border-gray-800"
                  >
                    <h4 className="font-bold text-purple-400 mb-1">{standard.standard}</h4>
                    <p className="text-sm text-gray-400">{standard.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Techie Trio Advantage */}
      <section className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
              The Techie Trio Documentation Advantage
            </h2>
            <div className="space-y-6 text-gray-300">
              <p className="text-lg leading-relaxed">
                Unlike generic documentation services, The Techie Trio combines <span className="text-purple-400 font-semibold">technical expertise</span> with <span className="text-cyan-400 font-semibold">excellent communication skills</span>. Our team includes developers who understand code, designers who value clarity, and writers who know how to explain complex concepts simply.
              </p>
              <p className="text-lg leading-relaxed">
                We don't just document what exists—we actively improve your product by identifying gaps, suggesting better user flows, and ensuring your documentation becomes a valuable asset that drives adoption and reduces support costs.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="p-6 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-xl border border-purple-500/20">
                  <h3 className="text-xl font-bold mb-3 text-purple-400">For Developers</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex gap-2"><span className="text-purple-400">→</span> API documentation & code examples</li>
                    <li className="flex gap-2"><span className="text-purple-400">→</span> Architecture & design patterns</li>
                    <li className="flex gap-2"><span className="text-purple-400">→</span> Integration guides & SDKs</li>
                  </ul>
                </div>
                <div className="p-6 bg-gradient-to-r from-cyan-600/10 to-blue-600/10 rounded-xl border border-cyan-500/20">
                  <h3 className="text-xl font-bold mb-3 text-cyan-400">For End Users</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex gap-2"><span className="text-cyan-400">→</span> Step-by-step tutorials</li>
                    <li className="flex gap-2"><span className="text-cyan-400">→</span> Video walkthroughs</li>
                    <li className="flex gap-2"><span className="text-cyan-400">→</span> FAQ & troubleshooting</li>
                  </ul>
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
                Ready for Better Documentation?
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                Let The Techie Trio create documentation that empowers your users and supports your product's success
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full font-semibold text-lg hover:scale-105 transition-transform hover:shadow-lg hover:shadow-purple-500/50"
                >
                  Start Your Project
                </a>
                <a
                  href="/portfolio"
                  className="px-8 py-4 border-2 border-purple-500/50 rounded-full font-semibold text-lg hover:bg-purple-500/10 transition-all"
                >
                  View Examples
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  )
}
