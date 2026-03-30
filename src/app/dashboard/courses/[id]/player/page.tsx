import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { PlayCircle, CheckCircle, ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default async function CoursePlayerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  // Check access
  const { data: access } = await supabase
    .from('course_access')
    .select('*')
    .eq('user_id', user.id)
    .eq('course_id', id)
    .single()

  if (!access) {
      // For demo, if access table doesn't exist or record not found, we redirect to catalog 
      // but in this phase we want to see the player
      // redirect(`/courses/${id}`)
  }

  const course = {
    title: 'Fundamentos de la Cocina Francesa',
    modules: [
      {
        title: 'Módulo 1: Mise en Place',
        lessons: [
            { id: 'l1', title: 'Introducción al curso', duration: '5:00' },
            { id: 'l2', title: 'Cuchillos y seguridad', duration: '12:00' }
        ]
      },
      {
        title: 'Módulo 2: Salsas Madre',
        lessons: [
            { id: 'l3', title: 'Béchamel perfecta', duration: '15:30' },
            { id: 'l4', title: 'Salsa Holandesa', duration: '18:45' }
        ]
      }
    ]
  }

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      {/* Sidebar */}
      <div className="w-80 flex-shrink-0 border-r border-zinc-100 flex flex-col bg-zinc-50/50">
        <div className="p-6 border-b border-zinc-100 flex items-center gap-4 bg-white">
          <Link href="/dashboard/my-courses">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-zinc-100">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h2 className="font-bold truncate text-sm">{course.title}</h2>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-8">
          {course.modules.map((module, i) => (
            <div key={i} className="space-y-3">
              <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] px-2">
                {module.title}
              </h3>
              <div className="space-y-1">
                {module.lessons.map((lesson) => (
                  <button key={lesson.id} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white hover:shadow-sm border border-transparent hover:border-zinc-100 transition-all text-sm text-left group">
                    <PlayCircle className="h-4 w-4 text-zinc-300 group-hover:text-zinc-900" />
                    <div className="flex-1">
                      <p className="font-semibold text-zinc-900 leading-tight">{lesson.title}</p>
                      <p className="text-[10px] text-zinc-400 font-medium mt-1 uppercase">{lesson.duration}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Player Area */}
      <div className="flex-1 bg-zinc-950 flex flex-col">
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="w-full max-w-5xl aspect-video bg-zinc-900 rounded-3xl shadow-[0_0_100px_rgba(0,0,0,0.5)] flex items-center justify-center border border-white/5 relative group cursor-pointer overflow-hidden">
                <PlayCircle className="h-24 w-24 text-white/10 group-hover:text-white/30 transition-all transform group-hover:scale-110" />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent p-8 flex items-end opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                        <div className="w-1/3 h-full bg-white" />
                    </div>
                </div>
            </div>
          </div>
          <div className="h-28 bg-white border-t border-zinc-100 flex items-center justify-between px-12">
            <div className="space-y-1">
              <h1 className="text-2xl font-black text-zinc-900 tracking-tight">1. Introducción al curso</h1>
              <p className="text-sm font-medium text-zinc-400 uppercase tracking-widest">Módulo 1: Mise en Place</p>
            </div>
            <div className="flex items-center gap-4">
                <Button variant="ghost" className="font-bold">Anterior</Button>
                <Button className="bg-zinc-900 text-white hover:bg-zinc-800 h-14 px-8 rounded-full font-bold gap-3">
                  Completar y siguiente <CheckCircle className="h-5 w-5" />
                </Button>
            </div>
          </div>
      </div>
    </div>
  )
}
