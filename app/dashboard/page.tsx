export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Bem-vindo!</h1>
        <p className="text-muted-foreground">
          Você está autenticado no sistema.
        </p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border p-6">
          <h3 className="text-2xl font-bold">100</h3>
          <p className="text-sm text-muted-foreground">Total de Usuários</p>
        </div>
        <div className="rounded-lg border p-6">
          <h3 className="text-2xl font-bold">50</h3>
          <p className="text-sm text-muted-foreground">Ativos Hoje</p>
        </div>
        <div className="rounded-lg border p-6">
          <h3 className="text-2xl font-bold">25</h3>
          <p className="text-sm text-muted-foreground">Novos Esta Semana</p>
        </div>
      </div>
    </div>
  )
}