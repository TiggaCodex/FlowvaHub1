const testimonials = [
  {
    name: 'Remote Designer',
    text: 'FlowvaHub helped me cut down unused subscriptions and earn rewards.',
  },
  {
    name: 'Startup Founder',
    text: 'It’s like a control panel for all our tools.',
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-gray-50">
      <h2 className="text-center text-3xl font-bold mb-12">
        Loved by Modern Teams
      </h2>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 px-6">
        {testimonials.map((t, i) => (
          <div key={i} className="bg-white p-8 rounded-2xl shadow-sm">
            <p className="text-gray-600">“{t.text}”</p>
            <p className="mt-4 font-semibold">{t.name}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
