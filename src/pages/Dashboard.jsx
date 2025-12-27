import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import RewardsChart from '../components/dashboard/RewardsChart'
import ReferralCard from '../components/dashboard/ReferralCard'
import DailyCheckin from '../components/dashboard/DailyCheckin'
import { supabase } from '../lib/supabase'

export default function Dashboard() {
  const { user } = useContext(AuthContext)
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    async function fetchProfile() {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (error) return alert(error.message)
      setProfile(data)
    }

    fetchProfile()
  }, [user.id])

  if (!profile) return <p className="p-10 text-center">Loading profile...</p>

  const referralLink = `${window.location.origin}/login?ref=${user.id}`

  return (
    <div className="p-10 space-y-8">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <RewardsChart userId={user.id} />

      <DailyCheckin user={user} profile={profile} setProfile={setProfile} />

      <ReferralCard referralLink={referralLink} />
    </div>
  )
}
