import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { getFeaturedTools } from '../../lib/api'
import Loading from '../ui/Loading'
import EmptyState from '../ui/EmptyState'
import ErrorState from '../ui/ErrorState'

export default function FeaturedTools() {
  const [tools, setTools] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchTools() {
      try {
        const data = await getFeaturedTools()
        setTools(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchTools()
  }, [])

  if (loading) return <Loading message="Loading featured tools..." />
  if (error) return <ErrorState message={error} />
  if (!tools.length) return <EmptyState message="No tools yet" />

  return (
    <section className="py-24 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12 dark:text-white">Featured Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tools.map((tool, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2 dark:text-white">{tool.name}</h3>
              <p className="text-gray-600 dark:text-gray-300">{tool.description}</p>
              <a href={tool.url} className="text-indigo-600 mt-4 inline-block hover:underline">
                Visit
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
