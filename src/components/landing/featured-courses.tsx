import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Star, Clock, ChefHat } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const FEATURED_COURSES = [
  {
    id: '1',
    title: 'Fundamentos de la Cocina Francesa',
    chef: 'Chef Jean-Pierre',
    category: 'Técnicas Base',
    price: 89,
    rating: 4.9,
    duration: '12 horas',
    lessons: 24,
    thumbnail: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '2',
    title: 'Repostería de Vanguardia',
    chef: 'Chef Elena Soria',
    category: 'Pastelería',
    price: 120,
    rating: 5.0,
    duration: '15 horas',
    lessons: 30,
    thumbnail: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '3',
    title: 'Sushiman Masterclass',
    chef: 'Kenji Tanaka',
    category: 'Cocina Asiática',
    price: 95,
    rating: 4.8,
    duration: '10 horas',
    lessons: 20,
    thumbnail: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=800',
  },
]

export function FeaturedCourses() {
  return (
    <section id="featured" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold tracking-tight text-zinc-900">Cursos Destacados</h2>
            <p className="text-zinc-500 text-lg max-w-2xl">
              Selección exclusiva de nuestras masterclasses más populares, diseñadas por los mejores chefs del mundo.
            </p>
          </div>
          <Link href="/courses">
            <Button variant="outline" className="border-zinc-200 hover:bg-zinc-50">Explorar catálogo completo</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURED_COURSES.map((course) => (
            <Card key={course.id} className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="relative aspect-video overflow-hidden">
                <Image 
                  src={course.thumbnail} 
                  alt={course.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <Badge className="absolute top-4 left-4 bg-white/90 text-zinc-900 hover:bg-white backdrop-blur-sm border-none font-semibold">
                  {course.category}
                </Badge>
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-2 text-zinc-500 text-xs font-medium uppercase tracking-wider">
                  <ChefHat className="h-3 w-3" />
                  {course.chef}
                </div>
                <h3 className="text-xl font-bold text-zinc-900 group-hover:text-zinc-600 transition-colors">
                  {course.title}
                </h3>
                <div className="flex items-center gap-4 text-sm text-zinc-500">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-zinc-900">{course.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {course.duration}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0 flex items-center justify-between border-t border-zinc-50 mt-auto">
                <div className="text-2xl font-bold text-zinc-900">
                  ${course.price}
                </div>
                <Link href={`/courses/${course.id}`}>
                  <Button className="bg-zinc-900 text-white hover:bg-zinc-800">Ver curso</Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
