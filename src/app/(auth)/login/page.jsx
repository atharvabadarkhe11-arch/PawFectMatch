'use client'

import { motion } from 'framer-motion'
import LoginForm from '@/components/auth/LoginForm'
import Link from 'next/link'

// Floating Paw SVG
const FloatingPaw = ({ delay }) => (
  <motion.div
    animate={{
      y: [0, -30, 0],
      rotate: [0, 15, -15, 0],
    }}
    transition={{
      duration: 8,
      repeat: Infinity,
      delay,
      ease: "easeInOut"
    }}
    className="absolute text-purple-300 opacity-30 text-6xl pointer-events-none"
  >
    🐾
  </motion.div>
)

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-indigo-100 relative overflow-hidden flex items-center justify-center px-4">
      {/* Floating Paws Background */}
      <FloatingPaw delay={0} />
      <FloatingPaw delay={2} />
      <FloatingPaw delay={4} />
      <FloatingPaw delay={6} />

      {/* Main Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-10 border border-white/50">
          {/* Logo & Title */}
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-block mb-6"
            >
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-extrabold text-4xl px-8 py-4 rounded-2xl shadow-xl">
                PawfectMatch
              </div>
            </motion.div>
            <h2 className="text-4xl font-bold text-gray-800 mb-3">Welcome Back! 🐾</h2>
            <p className="text-gray-600 text-lg">Log in to find playmates for your pet</p>
          </div>

          {/* Login Form */}
          <LoginForm />

          {/* Divider */}
          <div className="flex items-center my-8">
            <div className="flex-1 border-t border-gray-300"></div>
            <span className="px-4 text-gray-500 bg-white/90">or</span>
            <div className="flex-1 border-t border-gray-300"></div>
          </div>

          {/* Social Login Teaser */}
          <button className="w-full flex items-center justify-center gap-4 py-4 border-2 border-gray-300 rounded-2xl hover:border-purple-400 hover:bg-purple-50 transition duration-300">
            <svg className="w-6 h-6" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span className="font-medium text-gray-700">Continue with Google</span>
          </button>

          {/* Forgot Password & Sign Up */}
          <div className="mt-8 text-center">
            <Link
              href="/forgot-password"
              className="text-purple-600 hover:text-purple-700 font-medium transition"
            >
              Forgot your password?
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-10 text-center"
          >
            <p className="text-gray-600">
              Don&apos;t have a pet profile yet?{' '}
              <Link
                href="/register"
                className="font-bold text-purple-600 hover:text-purple-700 transition underline"
              >
                Sign up free
              </Link>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
