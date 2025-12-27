import { motion } from 'framer-motion'

const steps = [
  { title: 'Add Your Tools', desc: 'Connect or list the tools you already use.' },
  { title: 'Track & Organize', desc: 'See subscriptions, usage, and costs.' },
  { title: 'Earn Rewards', desc: 'Stay consistent and earn redeemable points.' },
]

export default function HowItWorks() {
  return (
    <section className="py-24">
      <h2 className="text-3xl font-bold text-center mb-16">How FlowvaHub Works</h2>

      <div className="max-w-4xl mx-auto space-y-12 px-6">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-2xl shadow-sm"
          >
            <h3 className="font-bold text-lg">{step.title}</h3>
            <p className="text-gray-600 mt-2">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
