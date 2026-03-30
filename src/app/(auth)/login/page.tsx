import { signInWithGoogle } from './actions'
import { GoogleLoginButton } from './google-button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Utensils } from 'lucide-react'

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-4">
      <Card className="w-full max-w-md border-none shadow-2xl overflow-hidden">
        <div className="h-32 bg-zinc-900 flex items-center justify-center">
            <Utensils className="h-12 w-12 text-white" />
        </div>
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold tracking-tight">Cursos Cocina</CardTitle>
          <CardDescription className="text-zinc-500 text-lg mt-2">
            Inicia sesión para acceder a tus cursos premium.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pb-8">
          <form action={signInWithGoogle}>
            <GoogleLoginButton />
          </form>
          <div className="relative pt-4">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-zinc-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-zinc-500">
                Seguridad garantizada por Supabase Auth
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
