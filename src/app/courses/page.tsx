import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/footer'
import { FeaturedCourses } from '@/components/landing/featured-courses'

export default function CoursesPage() {
  return (
    <div className="pt-20">
      <Navbar />
      <div className="bg-zinc-50 py-12 border-b border-zinc-100">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-zinc-900">Nuestros Cursos</h1>
          <p className="text-zinc-500 mt-2">Explora toda nuestra oferta educativa diseñada por expertos.</p>
        </div>
      </div>
      <FeaturedCourses />
      <Footer />
    </div>
  )
}
