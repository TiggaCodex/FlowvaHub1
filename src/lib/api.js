// src/lib/api.js
import { supabase } from './supabase'

export async function getUserProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()
  if (error) throw error
  return data
}

export async function getCommunityStats() {
  // Total users
  const { count: userCount } = await supabase
    .from('profiles')
    .select('id', { count: 'exact', head: true })

  // Total points
  const { data: totalPointsData } = await supabase
    .from('profiles')
    .select('points')

  const totalPoints = totalPointsData?.reduce((sum, p) => sum + p.points, 0) || 0

  return { userCount, totalPoints }
}

export async function getFeaturedTools(limit = 3) {
  const { data, error } = await supabase
    .from('tools')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit)
  if (error) throw error
  return data
}
