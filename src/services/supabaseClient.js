import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in .env'
  )
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export async function fetchAllStalls() {
  const { data, error } = await supabase
    .from('stalls')
    .select(
      `
      id,
      stall_number,
      department_name,
      tagline,
      description,
      location,
      items (
        id,
        item_name
      )
    `
    )
    .order('stall_number', { ascending: true })

  if (error) throw error
  return data || []
}
