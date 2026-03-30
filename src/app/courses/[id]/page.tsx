import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, Star, Users, CheckCircle2, PlayCircle, Lock } from 'lucide-react'
import Image from 'next/image'
import { createCheckoutPreference } from '../actions'

export default async function CourseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  // Dummy data for now
  const course = {
    title: 'Fundamentos de la Cocina Francesa',
    description: 'Aprende las bases que definen la gastronomía mundial. Desde cortes clásicos hasta salsas madre, este curso te dará las herramientas para cocinar como un verdadero profesional.',
    price: 89,
    rating: 4.9,
    students: 1250,
    duration: '12 horas',
    modulesCount: 6,
    lessonsCount: 24,
    thumbnail: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1200',
    curriculum: [
      {
        title: 'Módulo 1: Mise en Place y Cuchillos',
        lessons: ['Tipos de cuchillos', 'Mantenimiento y afilado', 'Cortes básicos (Juliana, Brunoise)', 'Organización en la cocina']
      },
      {
        title: 'Módulo 2: Salsas Madre',
        lessons: ['Béchamel perfecta', 'Velouté y sus derivados', 'Salsa Española', 'Holandesa paso a paso']
      }
    ]
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-zinc-900 text-white overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-30 blur-3xl pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-l from-zinc-400 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-zinc-800 text-zinc-300 hover:bg-zinc-700">Técnicas Base</Badge>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">{course.title}</h1>
              <p className="text-zinc-400 text-lg leading-relaxed">{course.description}</p>
              
              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2"><Star className="h-4 w-4 text-yellow-500 fill-zinc-900" /> <span className="font-bold">{course.rating}</span> Calificación</div>
                <div className="flex items-center gap-2"><Users className="h-4 w-4" /> <span className="font-bold">{course.students}</span> Alumnos</div>
                <div className="flex items-center gap-2"><Clock className="h-4 w-4" /> <span className="font-bold">{course.duration}</span> de contenido</div>
              </div>
            </div>
            
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
              <Image src={course.thumbnail} alt={course.title} fill className="object-cover" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-colors cursor-pointer">
                <PlayCircle className="h-20 w-20 text-white/80" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">¿Qué aprenderás?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['Dominio de cortes profesionales', 'Salsas clásicas francesas', 'Técnicas de cocción avanzadas', 'Presentación de platos gourmet', 'Manejo de tiempos en cocina', 'Selección de ingredientes premium'].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-zinc-600">
                    <CheckCircle2 className="h-5 w-5 text-zinc-900 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-3xl font-bold">Programa del curso</h2>
              <div className="space-y-4">
                {course.curriculum.map((module, i) => (
                  <div key={i} className="border border-zinc-100 rounded-xl overflow-hidden">
                    <div className="bg-zinc-50 px-6 py-4 font-bold border-b border-zinc-100 flex justify-between items-center">
                      {module.title}
                      <span className="text-xs font-normal text-zinc-500">{module.lessons.length} clases</span>
                    </div>
                    <div className="p-0">
                      {module.lessons.map((lesson, j) => (
                        <div key={j} className="px-6 py-3 flex items-center justify-between hover:bg-zinc-50 transition-colors border-b last:border-0 border-zinc-50">
                          <div className="flex items-center gap-3 text-sm text-zinc-600">
                            <PlayCircle className="h-4 w-4" />
                            {lesson}
                          </div>
                          <Lock className="h-4 w-4 text-zinc-300" />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-28 p-8 border border-zinc-100 rounded-3xl shadow-sm bg-white space-y-8">
              <div className="space-y-2">
                <p className="text-zinc-500 font-medium">Inversión única</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-zinc-900">${course.price}</span>
                  <span className="text-zinc-400 line-through text-lg">$149</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <form action={async () => {
                    'use server'
                    await createCheckoutPreference(id)
                }}>
                  <Button className="w-full h-14 text-lg font-bold bg-zinc-900 hover:bg-zinc-800 rounded-full">
                    Comprar ahora
                  </Button>
                </form>
                <p className="text-center text-xs text-zinc-400">7 días de garantía de satisfacción</p>
              </div>

              <div className="space-y-4 pt-4 border-t border-zinc-100">
                <p className="font-bold text-sm">Este curso incluye:</p>
                <ul className="space-y-3 text-sm text-zinc-600">
                  <li className="flex items-center gap-3"><PlayCircle className="h-4 w-4 text-zinc-900" /> Acceso de por vida</li>
                  <li className="flex items-center gap-3"><Users className="h-4 w-4 text-zinc-900" /> Comunidad de alumnos</li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="h-4 w-4 text-zinc-900" /> Certificado de finalización</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
