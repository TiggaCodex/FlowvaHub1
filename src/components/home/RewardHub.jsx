import { useEffect, useState, useContext } from 'react'
import { motion } from 'framer-motion'
import { AuthContext } from '../../context/AuthContext'
import { supabase } from '../../lib/supabase'
import { useNavigate } from 'react-router-dom'
import Loading from '../ui/Loading'
import EmptyState from '../ui/EmptyState'
import ErrorState from '../ui/ErrorState'

const POINTS_GOAL = 100

export default function RewardHub() {
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const [rewards, setRewards] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!user) {
      // Guest defaults
      setProfile({ points: 0, last_checkin: null })
      setRewards([
        { id: 1, action: 'Sample Reward: Sign up', points: 10 },
        { id: 2, action: 'Sample Reward: First Check-in', points: 10 },
      ])
      setLoading(false)
      return
    }

    async function fetchData() {
      try {
        setLoading(true)
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single()
        if (profileError) throw profileError
        setProfile(profileData)

        const { data: rewardsData, error: rewardsError } = await supabase
          .from('reward_history')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(5)
        if (rewardsError) throw rewardsError
        setRewards(rewardsData)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [user])

  if (loading) return <Loading message="Loading rewards..." />
  if (error) return <ErrorState message={error} />
  if (!profile) return <EmptyState message="No profile found" />

  const today = new Date().toISOString().split('T')[0]
  const checkedInToday = user && profile.last_checkin === today

  const handleDailyCheckin = async () => {
    if (!user) return alert('Please log in to check in!')
    if (checkedInToday) return alert('You already checked in today!')

    try {
      const { data, error } = await supabase
        .from('profiles')
        .update({ points: profile.points + 10, last_checkin: today })
        .eq('id', user.id)
        .select()
        .single()
      if (error) throw error
      setProfile(data)

      await supabase.from('reward_history').insert({
        user_id: user.id,
        points: 10,
        action: 'Daily Check-in',
      })
      alert('Check-in successful! +10 points')
    } catch (err) {
      alert(err.message)
    }
  }

  const progressPercent = Math.min((profile.points / POINTS_GOAL) * 100, 100)

  return (
    <section className="py-16 bg-indigo-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold mb-8 text-center dark:text-white"
        >
          Reward Hub
        </motion.h2>

        {/* Guest Signup Banner */}
        {!user && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-8 text-center bg-indigo-100 dark:bg-indigo-900 p-4 rounded-xl shadow"
          >
            <p className="text-indigo-900 dark:text-indigo-100 font-semibold mb-2">
              Sign up to start earning real rewards!
            </p>
            <button
              onClick={() => navigate('/login')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded transition"
            >
              Sign Up Now
            </button>
          </motion.div>
        )}

        <div className="flex flex-col md:flex-row gap-6">
          {/* Left: Points & Daily Check-in */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:w-1/3 bg-white dark:bg-gray-900 p-6 rounded-xl shadow text-center"
          >
            <h3 className="text-xl font-semibold mb-2 dark:text-white">Your Points</h3>
            <p className="text-indigo-600 text-3xl font-bold">{profile.points}</p>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 mt-4">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 1.2 }}
                className="h-4 bg-indigo-600 rounded-full"
              ></motion.div>
            </div>
            <p className="mt-2 text-sm dark:text-gray-300">
              {profile.points} / {POINTS_GOAL} points to next reward
            </p>

            <button
              onClick={handleDailyCheckin}
              className={`mt-4 px-4 py-2 rounded text-white ${
                !user
                  ? 'bg-gray-400 cursor-not-allowed'
                  : checkedInToday
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700'
              } transition`}
              disabled={!user || checkedInToday}
            >
              {!user ? 'Log in to Check-in' : checkedInToday ? 'Checked in Today ✅' : 'Daily Check-in (+10)'}
            </button>
          </motion.div>

          {/* Right: Recent Rewards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:w-2/3 bg-white dark:bg-gray-900 p-6 rounded-xl shadow"
          >
            <h3 className="text-xl font-semibold mb-4 dark:text-white">Recent Rewards</h3>
            {rewards.length === 0 && <EmptyState message="No rewards yet" />}
            <ul className="space-y-2">
              {rewards.map((r) => (
                <li
                  key={r.id}
                  className="flex justify-between bg-gray-50 dark:bg-gray-800 p-3 rounded"
                >
                  <span className="dark:text-white">{r.action}</span>
                  <span className="text-indigo-600 font-semibold">+{r.points}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
