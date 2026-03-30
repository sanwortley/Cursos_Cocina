import Link from 'next/link'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Utensils, LayoutDashboard, BookOpen, Users, Settings } from 'lucide-react'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const sidebarItems = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Cursos', href: '/admin/courses', icon: BookOpen },
    { name: 'Usuarios', href: '/admin/users', icon: Users },
    { name: 'Configuración', href: '/admin/settings', icon: Settings },
  ]

  return (
    <div className="flex min-h-screen bg-white">
      <aside className="w-64 border-r border-zinc-100 hidden md:flex flex-col fixed inset-y-0">
        <div className="h-16 flex items-center gap-3 px-6 border-b border-zinc-100">
          <div className="bg-zinc-900 p-1.5 rounded-md">
            <Utensils className="h-4 w-4 text-white" />
          </div>
          <span className="font-bold tracking-tight">Cursos Cocina</span>
        </div>
        <ScrollArea className="flex-1 px-4 py-6">
          <nav className="space-y-1">
            {sidebarItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg hover:bg-zinc-50 transition-colors text-zinc-600 hover:text-zinc-900"
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            ))}
          </nav>
        </ScrollArea>
      </aside>
      <main className="flex-1 md:pl-64">
        {children}
      </main>
    </div>
  )
}
