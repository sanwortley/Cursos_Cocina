import { Navbar } from '@/components/landing/navbar'
import { Hero } from '@/components/landing/hero'
import { FeaturedCourses } from '@/components/landing/featured-courses'
import { ChefSection } from '@/components/landing/chef-section'
import { Footer } from '@/components/landing/footer'

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <FeaturedCourses />
      <ChefSection />
      
      {/* Testimonials Section (Quick implementation) */}
      <section id="testimonials" className="py-24 bg-white border-t border-zinc-100">
        <div className="container mx-auto px-4 text-center space-y-12">
          <div className="space-y-4">
             <h2 className="text-4xl font-bold tracking-tight text-zinc-900">Lo que dicen nuestros alumnos</h2>
             <p className="text-zinc-500 max-w-2xl mx-auto">Experiencias reales de personas que transformaron su cocina.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-8 rounded-2xl bg-zinc-50 border border-zinc-100 space-y-4">
                <div className="flex text-yellow-500">
                  {[1, 2, 3, 4, 5].map((star) => <span key={star}>★</span>)}
                </div>
                <p className="text-zinc-600 italic">"Los cursos de la chef Mariana son de otro nivel. La calidad del video y la explicación detallada me permitieron hacer platos que nunca creí posibles."</p>
                <div className="font-bold text-zinc-900">— Alumno Feliz {i}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
