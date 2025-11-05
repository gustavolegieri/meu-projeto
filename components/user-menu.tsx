'use client' =

import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"

export default function UserMenu() {
  const router = useRouter()
  

  const { data: session, isPending } = authClient.useSession()


  if (isPending) {
    return <Skeleton className="h-9 w-24" />
  }

  
  if (!session) {
    return <Button asChild><Link href="/login">Entrar</Link></Button>
  }


  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          {session.user.name}  {}
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        {}
        <DropdownMenuItem>
          {session.user.email}
        </DropdownMenuItem>
        
        <DropdownMenuSeparator />
        
        {}
        <DropdownMenuItem asChild>
          <Button
            variant="destructive"
            onClick={() => {
              authClient.signOut({
                fetchOptions: {
                  onSuccess: () => router.push("/login")
                }
              })
            }}
          >
            Sair
          </Button>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}