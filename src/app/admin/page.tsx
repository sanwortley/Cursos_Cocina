import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Utensils, Users, DollarSign, BookOpen } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function AdminDashboard() {
  const stats = [
    { title: 'Ingresos Totales', value: '$12,450', icon: DollarSign, color: 'text-green-600' },
    { title: 'Estudiantes Activos', value: '1,250', icon: Users, color: 'text-blue-600' },
    { title: 'Cursos Publicados', value: '12', icon: BookOpen, color: 'text-purple-600' },
  ]

  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Panel de Administración</h1>
        <Link href="/admin/courses/new">
          <Button className="bg-zinc-900 text-white hover:bg-zinc-800 rounded-full px-6">Crear Nuevo Curso</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-none shadow-sm bg-zinc-50/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-black uppercase tracking-widest text-zinc-400">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-zinc-900">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-zinc-100 shadow-none">
        <CardHeader>
          <CardTitle>Cursos Recientes</CardTitle>
        </CardHeader>
        <CardContent>
           <div className="divide-y divide-zinc-100">
             {[1, 2, 3].map((i) => (
                <div key={i} className="py-4 flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 bg-zinc-100 rounded-xl flex items-center justify-center group-hover:bg-zinc-900 transition-colors">
                      <Utensils className="h-6 w-6 text-zinc-400 group-hover:text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-zinc-900">Curso de Gastronomía Avanzada {i}</p>
                      <p className="text-xs text-zinc-400 font-medium">Publicado hace {(i * 2)} días • 24 alumnos</p>
                    </div>
                  </div>
                  <Link href={`/admin/courses/${i}`}>
                    <Button variant="outline" size="sm" className="rounded-full border-zinc-200 hover:bg-zinc-900 hover:text-white transition-all">Editar</Button>
                  </Link>
                </div>
             ))}
           </div>
        </CardContent>
      </Card>
    </div>
  )
}
