import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import Button from '../ui/Button'
import heroIllustration from '../../assets/flowvahub-hero.png'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext' 

export default function Hero() {
  const navigate = useNavigate()
  const { user } = useContext(AuthContext) // Supabase user state

  const handleGetStarted = () => {
    if (user) {
      navigate('/dashboard') // already logged in
    } else {
      navigate('/signup') // new user
    }
  }

  return (
    <section className="relative pt-32 pb-24 text-center bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 overflow-hidden">
      
      {/* Floating Hero Illustration */}
      <motion.img
        src={heroIllustration}
        alt="FlowvaHub illustration"
        className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1/3 max-w-md opacity-80"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Hero Text */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-extrabold leading-tight text-white z-10 relative"
      >
        One Hub for All Your Tools. <br />
        <span className="text-yellow-300">Stay Productive. Get Rewarded.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="max-w-xl mx-auto mt-6 text-gray-200 relative z-10"
      >
        Organize your digital tools, track subscriptions, and earn rewards for consistency.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-8 relative z-10"
      >
        <Button onClick={handleGetStarted}>Get Started</Button>
      </motion.div>
    </section>
  )
}
