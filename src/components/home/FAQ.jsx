import { useState } from 'react'

const faqs = [
  { q: 'How does FlowvaHub work?', a: 'You can organize all your tools and subscriptions in one place, track usage, and earn rewards.' },
  { q: 'Can I earn points daily?', a: 'Yes! You can check in daily and complete tasks to earn points.' },
  { q: 'Is my data safe?', a: 'Absolutely. We use Supabase and RLS to ensure your data is secure.' },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  return (
    <section className="py-24 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl font-bold mb-12 text-center dark:text-white">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((f, idx) => (
            <div key={idx} className="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl shadow">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full text-left flex justify-between items-center text-gray-800 dark:text-white font-semibold"
              >
                {f.q}
                <span>{openIndex === idx ? '-' : '+'}</span>
              </button>
              {openIndex === idx && <p className="mt-4 text-gray-600 dark:text-gray-300">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
