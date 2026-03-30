import Image from 'next/image'
import { Button } from '@/components/ui/button'

export function ChefSection() {
  return (
    <section id="chef" className="py-24 bg-zinc-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square md:aspect-auto md:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
            <Image 
              src="/images/chef_photo.png" 
              alt="Executive Chef" 
              fill 
              className="object-cover"
            />
          </div>
          <div className="space-y-8">
            <div className="inline-block px-4 py-1.5 rounded-full border border-zinc-200 bg-white text-zinc-900 text-sm font-medium tracking-wide">
              CONOCE A TU INSTRUCTORA
            </div>
            <h2 className="text-5xl font-bold tracking-tight text-zinc-900 leading-tight">
              Aprende de la pasión y la <span className="text-zinc-400">excelencia culinaria</span>
            </h2>
            <p className="text-xl text-zinc-600 leading-relaxed">
              Soy la Chef Mariana Costa, con más de 20 años en cocinas con estrellas Michelin. Mi misión es democratizar la alta cocina, enseñándote no solo recetas, sino la técnica y el alma detrás de cada plato.
            </p>
            <div className="grid grid-cols-2 gap-8 py-4">
              <div>
                <div className="text-3xl font-bold text-zinc-900">20+</div>
                <div className="text-zinc-500 font-medium">Años de experiencia</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-zinc-900">50k+</div>
                <div className="text-zinc-500 font-medium">Estudiantes graduados</div>
              </div>
            </div>
            <Button size="lg" className="bg-zinc-900 text-white hover:bg-zinc-800 text-lg px-8 py-7 rounded-full font-bold w-full sm:w-auto">
              Saber más sobre mi trayectoria
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
