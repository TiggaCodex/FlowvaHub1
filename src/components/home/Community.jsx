import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { getCommunityStats } from '../../lib/api'
import Loading from '../ui/Loading'
import ErrorState from '../ui/ErrorState'

export default function Community() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchStats() {
      try {
        const data = await getCommunityStats()
        setStats(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) return <Loading message="Loading community stats..." />
  if (error) return <ErrorState message={error} />
  if (!stats) return <p className="text-center py-10 text-gray-400">No stats yet</p>

  return (
    <section className="py-24 bg-gray-100 dark:bg-gray-700">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12 dark:text-white">Community Highlights</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow"
          >
            <h3 className="text-xl font-semibold dark:text-white">Total Users</h3>
            <p className="text-indigo-600 text-2xl font-bold mt-2">{stats.userCount}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow"
          >
            <h3 className="text-xl font-semibold dark:text-white">Total Points Earned</h3>
            <p className="text-indigo-600 text-2xl font-bold mt-2">{stats.totalPoints}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow"
          >
            <h3 className="text-xl font-semibold dark:text-white">Active Tools</h3>
            <p className="text-indigo-600 text-2xl font-bold mt-2">Coming Soon</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
