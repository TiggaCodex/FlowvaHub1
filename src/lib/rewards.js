import { supabase } from './supabase'

export async function dailyCheckIn(userId) {
  const today = new Date().toISOString().slice(0, 10)

  const { data } = await supabase
    .from('profiles')
    .select('last_checkin, points')
    .eq('id', userId)
    .single()

  if (data.last_checkin === today) return { error: 'Already checked in' }

  await supabase.from('profiles').update({
    points: data.points + 10,
    last_checkin: today
  }).eq('id', userId)

  return { success: true }
}
