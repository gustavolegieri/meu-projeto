import RegisterForm from '@/components/register-form'

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md space-y-8 p-8">
        <h1 className="text-2xl font-bold">Criar Conta</h1>
        <RegisterForm />
      </div>
    </div>
  )
}