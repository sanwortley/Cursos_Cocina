'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { headers } from 'next/headers'

export async function signInWithGoogle() {
  const supabase = await createClient()
  const headersList = await headers()
  const origin = headersList.get('origin') || process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

  console.log('--- SignIn with Google ---')
  console.log('Origin:', origin)

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${origin}/api/auth/callback`,
    },
  })

  if (error) {
    console.error('OAuth Error:', error)
    redirect(`/login?error=${encodeURIComponent(error.message)}`)
  }

  if (data.url) {
    console.log('Redirecting to:', data.url)
    redirect(data.url)
  }
  
  console.log('No URL returned from Supabase')
}

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/')
}
