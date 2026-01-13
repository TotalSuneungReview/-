import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://podqqchxlurlvezuqwvd.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBvZHFxY2h4bHVybHZlenVxd3ZkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgxMjMyNDAsImV4cCI6MjA4MzY5OTI0MH0.1pfOEoKmp9iYLMxpl-O_SUuTEGQyBWtfyscxd97o_lo'

export const supabase = createClient(supabaseUrl, supabaseKey)