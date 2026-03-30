import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/landing/navbar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default async function MyCoursesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return <div className="pt-32 text-center">Cargando...</div>
  }

  const { data: access } = await supabase
    .from('course_access')
    .select('*, courses(*, chefs(*))')
    .eq('user_id', user.id)

  return (
    <div className="min-h-screen bg-zinc-50 pt-20">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">Mis Cursos</h1>
        
        {!access || access.length === 0 ? (
          <Card className="p-12 text-center space-y-4 shadow-none border-zinc-200">
            <CardTitle>Aún no tienes cursos</CardTitle>
            <p className="text-zinc-500">Explora nuestro catálogo y comienza a aprender hoy mismo.</p>
            <div className="pt-4">
              <Link href="/courses">
                <Button className="bg-zinc-900 text-white px-8">Ir al Catálogo</Button>
              </Link>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {access.map((item: any) => (
              <Card key={item.id} className="overflow-hidden group border-none shadow-sm hover:shadow-md transition-all">
                <div className="relative aspect-video">
                  <Image 
                    src={item.courses.thumbnail_url || 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800'} 
                    alt={item.courses.title} 
                    fill 
                    className="object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl leading-tight">{item.courses.title}</CardTitle>
                  <p className="text-sm text-zinc-500">Por {item.courses.chefs?.name || 'Chef Experto'}</p>
                </CardHeader>
                <CardContent>
                  <Link href={`/dashboard/courses/${item.courses.id}/player`}>
                    <Button className="w-full bg-zinc-900 text-white hover:bg-zinc-800">Continuar aprendiendo</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
