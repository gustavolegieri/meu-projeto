'use client' 

import { useState, useTransition } from 'react'
import { criarCategoria } from '../actions'
import { toast } from 'sonner'

export default function AddCategorias() {

  const [open, setOpen] = useState(false)
  
  const [isPending, startTransition] = useTransition()

  async function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const result = await criarCategoria(formData)

      if (result.error) {
        toast.error(result.error)
      } else {
        toast.success('Categoria criada!') 
        setOpen(false)  
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {}
      <DialogTrigger asChild>
        <Button>Adicionar Categoria</Button>
      </DialogTrigger>

      {}
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Adicionar Categoria</DialogTitle>
        </DialogHeader>

        <form action={handleSubmit}>
          <Label htmlFor="nome">Nome</Label>
          <Input
            id="nome"
            name="nome"
            placeholder="Ex: Pizzas"
            required
            disabled={isPending}  {}
          />

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Criando...' : 'Criar'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}