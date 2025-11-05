import { SidebarTrigger } from "@/components/ui/sidebar"
import UserMenu from "@/components/user-menu"

export default function PainelLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        {/* Header fixo no topo */}
        <header className="flex h-16 items-center justify-between border-b px-4">
          <SidebarTrigger />  {/* ← Botão ☰ para abrir/fechar */}
          <UserMenu />         {/* ← Nome do usuário + logout */}
        </header>
        
        {/* Conteúdo das páginas */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}