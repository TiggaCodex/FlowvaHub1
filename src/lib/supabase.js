// src/lib/supabase.js
import { createClient } from '@supabase/supabase-js'

// Supabase URL and anon key
// Replace with YOUR actual Supabase project URL and anon key
const SUPABASE_URL = 'https://your-project-ref.supabase.co'
const SUPABASE_ANON_KEY = 'your-anon-key'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
