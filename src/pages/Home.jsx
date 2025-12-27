import { motion } from 'framer-motion'
import Hero from '../components/home/Hero'
import Features from '../components/home/Features'
import RewardHub from '../components/home/RewardHub'
import Community from '../components/home/Community'
import FAQ from '../components/home/FAQ'
import Footer from '../components/home/Footer'

export default function Home() {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen space-y-24">

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <Hero />
      </motion.div>

      {/* Features Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <Features />
      </motion.div>

      {/* Reward Hub Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <RewardHub />
      </motion.div>

      {/* Community Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <Community />
      </motion.div>

      {/* FAQ Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <FAQ />
      </motion.div>

      {/* Footer Section */}
      <Footer />
    </div>
  )
}
