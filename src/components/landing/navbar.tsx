import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Utensils } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { UserNav } from './user-nav'

export async function Navbar() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  let role = 'user'
  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()
    role = profile?.role || 'user'
  }

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-zinc-900 p-2 rounded-lg group-hover:scale-110 transition-transform">
            <Utensils className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-zinc-900">Cursos Cocina</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
          <Link href="/courses" className="hover:text-zinc-900 transition-colors">Cursos</Link>
          <Link href="#chef" className="hover:text-zinc-900 transition-colors">La Chef</Link>
          <Link href="#testimonials" className="hover:text-zinc-900 transition-colors">Testimonios</Link>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <UserNav user={user} role={role} />
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" className="text-sm font-medium">Ingresar</Button>
              </Link>
              <Link href="/courses">
                <Button className="bg-zinc-900 text-white hover:bg-zinc-800 px-6">Empezar ahora</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
