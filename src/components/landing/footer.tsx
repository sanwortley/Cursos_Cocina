import Link from 'next/link'
import { Utensils } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-400 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1 space-y-6">
            <Link href="/" className="flex items-center gap-2 text-white">
              <Utensils className="h-6 w-6" />
              <span className="font-bold text-xl tracking-tight">Cursos Cocina</span>
            </Link>
            <p className="text-sm leading-relaxed">
              Elevando el estándar de la educación culinaria digital. Transformamos entusiastas en expertos gastronómicos.
            </p>
            <div className="flex gap-4">
              <div className="h-5 w-5 cursor-pointer hover:text-white transition-colors" />
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Plataforma</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/courses" className="hover:text-white transition-colors">Todos los cursos</Link></li>
              <li><Link href="/login" className="hover:text-white transition-colors">Área personal</Link></li>
              <li><Link href="/gift-cards" className="hover:text-white transition-colors">Tarjetas de regalo</Link></li>
              <li><Link href="/bundles" className="hover:text-white transition-colors">Programas completos</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Nosotros</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="#chef" className="hover:text-white transition-colors">La Chef</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Trabaja con nosotros</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contacto</Link></li>
              <li><Link href="/press" className="hover:text-white transition-colors">Prensa</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/terms" className="hover:text-white transition-colors">Términos de servicio</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacidad</Link></li>
              <li><Link href="/refunds" className="hover:text-white transition-colors">Política de reembolso</Link></li>
              <li><Link href="/cookies" className="hover:text-white transition-colors">Cookies</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-zinc-800 text-xs flex flex-col md:flex-row justify-between gap-4">
          <p>© 2026 Cursos Cocina Premium. Todos los derechos reservados.</p>
          <p>Diseñado para amantes de la gastronomía.</p>
        </div>
      </div>
    </footer>
  )
}
