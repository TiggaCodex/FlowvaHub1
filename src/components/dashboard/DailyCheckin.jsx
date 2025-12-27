import { supabase } from '../../lib/supabase'

export default function DailyCheckin({ user, profile, setProfile }) {
  const handleCheckin = async () => {
    const today = new Date().toISOString().split('T')[0]

    if (profile.last_checkin === today) {
      alert('You already checked in today')
      return
    }

    const { data, error } = await supabase
      .from('profiles')
      .update({
        points: profile.points + 10,
        last_checkin: today
      })
      .eq('id', user.id)
      .select()
      .single()

    if (error) return alert(error.message)

    setProfile(data)
    alert('Check-in successful! +10 points')
  }

  return (
    <button
      onClick={handleCheckin}
      className="bg-primary text-white px-4 py-2 rounded shadow hover:bg-primary/90 transition"
    >
      Daily Check-in (+10)
    </button>
  )
}
