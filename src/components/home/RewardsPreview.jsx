import { motion } from 'framer-motion'

export default function RewardsPreview() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4">
            Productivity that Pays You Back
          </h2>
          <p className="text-gray-600">
            Earn points for daily check-ins, referrals, and smart tool usage.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-8 shadow-xl"
        >
          <p className="text-sm text-gray-500">Your Points</p>
          <h3 className="text-4xl font-bold text-primary mt-2">1,240</h3>
          <div className="mt-6 space-y-3">
            <div className="h-3 bg-gray-200 rounded-full">
              <div className="h-3 w-2/3 bg-primary rounded-full"></div>
            </div>
            <p className="text-xs text-gray-500">Next reward in 260 points</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
