'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Code2, Palette, Rocket, Sparkles } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'  // Make sure this import is at the top of your file


export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20" />

        {/* Animated grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          {/* Floating badge - Now Clickable */}
          <Link href="/what-we-do">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/50 backdrop-blur-sm hover:bg-purple-500/20 transition-all hover:border-purple-500 cursor-pointer group"
            >
              <Image
                src="/logo.png"
                alt="The Techie Trio Logo"
                width={35}
                height={35}
                className="object-contain group-hover:scale-110 transition-transform"
                priority
              />
              <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                Digital Creation Agency
              </span>
              <svg
                className="w-4 h-4 text-gray-400 group-hover:text-purple-400 group-hover:translate-x-1 transition-all"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.div>
          </Link>
          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400"
          >
            The Techie Trio
          </motion.h1>

          {/* Slogan */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-400 mb-6 max-w-3xl mx-auto"
          >
            Where Curiosity Meets Creativity
          </motion.p>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto"
          >
            Three Experts, One Mission: Promote Your Business & Boost Your Sales
          </motion.p>

          {/* Keywords */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mb-12 max-w-4xl mx-auto"
          >
            <div className="px-6 py-3 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-full backdrop-blur-sm">
              <span className="text-sm md:text-base font-semibold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
                Be Digital With Us
              </span>
            </div>
            <div className="px-6 py-3 bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border border-cyan-500/30 rounded-full backdrop-blur-sm">
              <span className="text-sm md:text-base font-semibold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                Advertise. Engage. Grow
              </span>
            </div>
            <div className="px-6 py-3 bg-gradient-to-r from-pink-600/20 to-orange-600/20 border border-pink-500/30 rounded-full backdrop-blur-sm">
              <span className="text-sm md:text-base font-semibold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-orange-400">
                Code Your Thoughts
              </span>
            </div>
          </motion.div>
          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/book-service">
              <button className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full font-semibold text-lg overflow-hidden transition-all hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50">
                <span className="relative z-10 flex items-center gap-2">
                  Get Started
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </Link>

            <Link href="/portfolio">
              <button className="px-8 py-4 border-2 border-purple-500/50 rounded-full font-semibold text-lg hover:bg-purple-500/10 transition-all hover:border-purple-500">
                View Our Work
              </button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
          >
            {[
              { value: '100+', label: 'Projects' },
              { value: '50+', label: 'Happy Clients' },
              { value: '2X', label: 'Work Rate' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
                  {stat.value}
                </div>
                <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
              Our Expertise
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              We deliver exceptional digital solutions with a focus on innovation and quality
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Palette className="w-12 h-12" />,
                title: 'All-Round Promotion',
                description: 'We provide All-Round Promotion for brands — from a little content to digital marketing and creative design.',
                color: 'from-purple-700 to-pink-400',
                link: '/all-round-promotion'
              },
              {
                icon: <Rocket className="w-12 h-12" />,
                title: 'Social Media Management',
                description: 'From ideas to uploads — we manage everything! Boost your presence with our smart and creative social media management.',
                color: 'from-pink-600 to-cyan-300',
                link: '/social-media-manegement'
              },
              {
                icon: <Code2 className="w-12 h-12" />,
                title: 'Web & App Development',
                description: 'Turning your ideas into digital reality! From websites to apps — we build it all with smart design and smooth performance.',
                color: 'from-cyan-300 to-blue-500',
                link: '/app-web-dev'
              }
            ].map((service, index) => (
              <Link key={index} href={service.link}>
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="group relative cursor-pointer"
                >
                  {/* Glow effect */}
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${service.color} rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500`} />

                  {/* Card content */}
                  <div className="relative p-8 bg-gray-900/90 backdrop-blur-sm rounded-2xl border border-gray-800 hover:border-purple-500/50 transition-all duration-300 h-full">
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${service.color} mb-4`}>
                      {service.icon}
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                    <p className="text-gray-400 mb-4">{service.description}</p>

                    {/* Arrow indicator */}
                    <div className="flex items-center gap-2 text-purple-400 font-semibold text-sm group-hover:gap-3 transition-all">
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </main>
  )
}
