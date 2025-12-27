import { motion } from 'framer-motion'
import { FaRocket, FaUsers, FaGift } from 'react-icons/fa'

const features = [
  { icon: <FaRocket />, title: 'Boost Productivity', desc: 'Organize all your tools in one dashboard.' },
  { icon: <FaUsers />, title: 'Collaborate Easily', desc: 'Share and manage with your team seamlessly.' },
  { icon: <FaGift />, title: 'Earn Rewards', desc: 'Check in daily and get points for engagement.' },
]

export default function Features() {
  return (
    <section className="py-24 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12 dark:text-white">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="bg-gray-50 dark:bg-gray-900 p-8 rounded-xl shadow hover:shadow-lg transition"
            >
              <div className="text-4xl mb-4 text-indigo-600">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2 dark:text-white">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
