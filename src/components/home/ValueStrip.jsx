import { motion } from 'framer-motion'

const items = [
  { label: 'Tools Tracked', value: '500+' },
  { label: 'Rewards Earned', value: '$10k+' },
  { label: 'Active Users', value: '2,000+' },
]

export default function ValueStrip() {
  return (
    <section className="py-16 bg-gradient-to-r from-primary to-purple-600 text-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
          >
            <h3 className="text-4xl font-extrabold">{item.value}</h3>
            <p className="opacity-80 mt-2">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
