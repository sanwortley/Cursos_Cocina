import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'

export function Hero() {
  return (
    <section className="relative h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <Image 
          src="/images/hero_background.png" 
          alt="Luxury Kitchen" 
          fill 
          className="object-cover brightness-[0.4]"
          priority
          sizes="100vw"
        />
      </div>
      
      <div className="container relative z-10 mx-auto px-4 text-white">
        <div className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="inline-block px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-sm font-medium tracking-wide">
            EXPERIENCIA GASTRONÓMICA PREMIUM
          </div>
          <h1 className="text-6xl md:text-8xl font-bold leading-tight">
            Domina el arte de la <span className="text-zinc-400">alta cocina</span> desde casa
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 max-w-xl leading-relaxed">
            Aprende técnicas profesionales, secretos de chefs estrella y recetas exclusivas en formato cinematográfico 4K.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link href="/courses">
              <Button size="lg" className="bg-white text-zinc-900 hover:bg-zinc-100 text-lg px-8 py-7 rounded-full font-bold">
                Explorar Cursos
              </Button>
            </Link>
            <Link href="#featured">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 text-lg px-8 py-7 rounded-full font-bold backdrop-blur-sm">
                Ver destacados
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50 hidden md:block">
        <div className="w-px h-16 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  )
}
