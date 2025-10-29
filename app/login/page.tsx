import LoginForm from '@/components/login-form'
import Link from 'next/link'

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md space-y-8 p-8">
        <h1 className="text-2xl font-bold">Login</h1>
        <LoginForm />
        <p className="text-center text-sm">
          Não tem conta?{' '}
          <Link href="/register" className="text-blue-500 hover:underline">
            Criar conta
          </Link>
        </p>
      </div>
    </div>
  )
}