import { useEffect, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { motion } from 'framer-motion'
import { supabase } from '../../lib/supabase'
import Loading from '../ui/Loading'
import EmptyState from '../ui/EmptyState'
import ErrorState from '../ui/ErrorState'

export default function RewardsChart({ userId }) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchRewards() {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('reward_history')
          .select('points, created_at')
          .eq('user_id', userId)
          .order('created_at', { ascending: true })

        if (error) throw error

        const formatted = data.map(item => ({
          points: item.points,
          created_at: new Date(item.created_at).toLocaleDateString()
        }))

        setData(formatted)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchRewards()
  }, [userId])

  if (loading) return <Loading message="Loading rewards..." />
  if (error) return <ErrorState message={error} />
  if (!data.length) return <EmptyState message="No rewards yet" />

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md"
    >
      <h3 className="text-lg font-semibold mb-4 dark:text-white">Rewards Overview</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="created_at" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="points" stroke="#6C4EFF" />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
