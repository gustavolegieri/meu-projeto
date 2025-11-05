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
      {/* Botão que abre o dialog */}
      <DialogTrigger asChild>
        <Button>Adicionar Categoria</Button>
      </DialogTrigger>

      {/* Conteúdo do dialog */}
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Adicionar Categoria</DialogTitle>
        </DialogHeader>

        <form action={handleSubmit}>
          <Label htmlFor="nome">Nome</Label>
          <Input
           defaultValue={categoria.nome} 
           name="nome"
          />
          <Dialog>
  <DialogContent>
    <DialogTitle>Excluir Categoria</DialogTitle>
    <DialogDescription>
      Tem certeza que deseja excluir <strong>{categoria.nome}</strong>?
    </DialogDescription>
    
    <DialogFooter>
      <Button onClick={() => setOpen(false)}>Cancelar</Button>
      <Button 
        variant="destructive"
        onClick={handleDelete}
      >
        Excluir
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
  )
}