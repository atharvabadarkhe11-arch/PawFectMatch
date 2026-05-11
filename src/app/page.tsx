'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'

// SVG Icons (inline for performance)
const PawIcon = () => (
  <svg className="w-12 h-12 text-pink-500" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zm-6 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-9 6c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
  </svg>
)

const HeartIcon = () => (
  <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
  </svg>
)

export default function LandingPage() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const features = [
    { title: "Swipe to Match", desc: "Tinder-style swiping for your pet's perfect playmate" },
    { title: "Advanced Search", desc: "Filter by breed, age, temperament, and more" },
    { title: "Real-Time Chat", desc: "Instant messaging when it's a mutual match" },
    { title: "Safe & Private", desc: "Chat only after both pets like each other" },
  ]

  const testimonials = [
    { name: "Max the Labrador", owner: "Sarah", text: "Found my best buddy! We have playdates every week now 🐕" },
    { name: "Luna the Cat", owner: "Mike", text: "Luna made a new friend! The search filters are amazing 😻" },
    { name: "Buddy the Beagle", owner: "Emma", text: "Best app for dogs! Buddy is so happy with his new pals 🎾" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-20 left-10 opacity-20"
        >
          <PawIcon />
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-32 right-20 opacity-20"
        >
          <HeartIcon />
        </motion.div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <h1 className="text-7xl md:text-8xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
            PawfectMatch
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-3xl md:text-4xl font-light text-gray-800 mb-8"
          >
            Where Pets Find Their <span className="font-bold text-purple-600">Soulmates</span> 🐾
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto"
          >
            The ultimate pet dating app — swipe, match, and chat with compatible furry friends. 
            Because every pet deserves a playdate partner!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link
              href="/register"
              className="group relative px-10 py-5 text-xl font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 rounded-full overflow-hidden shadow-2xl transform hover:scale-110 transition duration-300"
            >
              <span className="relative z-10">Get Started Free 🐕🐈</span>
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition"></span>
            </Link>
            <Link
              href="/login"
              className="px-10 py-5 text-xl font-bold text-purple-600 border-4 border-purple-600 rounded-full hover:bg-purple-600 hover:text-white transition duration-300 transform hover:scale-110"
            >
              Already Have a Pet Profile?
            </Link>
          </motion.div>
        </motion.div>

        {/* Floating Paw Prints */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex gap-4 opacity-40">
          {[1, 2, 3, 4].map(i => (
            <motion.div
              key={i}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
            >
              <PawIcon />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white/70 backdrop-blur">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center text-gray-800 mb-16"
        >
          Why Pet Owners Love PawfectMatch
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onMouseEnter={() => setHoveredCard(i)}
              onMouseLeave={() => setHoveredCard(null)}
              className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-8 text-center shadow-xl hover:shadow-2xl transition duration-500"
            >
              <motion.div
                animate={{ scale: hoveredCard === i ? 1.2 : 1 }}
                className="mb-6"
              >
                <HeartIcon />
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-20 px-6">
        <h2 className="text-5xl font-bold text-center text-gray-800 mb-16">Happy Tails 💕</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white rounded-3xl p-8 shadow-2xl text-center"
            >
              <div className="mb-6">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto border-4 border-purple-300"></div>
              </div>
              <p className="text-lg italic text-gray-700 mb-6">&quot;{t.text}&quot;</p>
              <p className="font-bold text-purple-600">{t.name}</p>
              <p className="text-sm text-gray-500">— {t.owner}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Premium Teaser */}
      <section className="py-20 px-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">Go Premium for More Matches!</h2>
          <p className="text-2xl mb-10">Super Likes • See Who Likes You • Unlimited Swipes</p>
          <button className="bg-white text-purple-600 px-12 py-6 rounded-full text-2xl font-bold hover:bg-gray-100 transition transform hover:scale-110 shadow-2xl">
            Unlock Premium ✨
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center text-gray-600 bg-white/50">
        <p className="text-lg">&copy; 2025 PawfectMatch. Made with ❤️ for pets everywhere.</p>
        <p className="mt-4 text-sm">Privacy • Terms • Contact</p>
      </footer>
    </div>
  )
}
