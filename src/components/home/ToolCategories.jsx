const categories = [
  'Design Tools',
  'AI Tools',
  'Finance Apps',
  'Marketing Platforms',
  'Dev Tools',
]

export default function ToolCategories() {
  return (
    <section className="py-20">
      <h2 className="text-center text-3xl font-bold mb-12">
        Works With All Your Tools
      </h2>

      <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
        {categories.map((cat, i) => (
          <span
            key={i}
            className="px-6 py-3 bg-gray-100 rounded-full text-sm font-medium hover:bg-primary hover:text-white transition"
          >
            {cat}
          </span>
        ))}
      </div>
    </section>
  )
}
