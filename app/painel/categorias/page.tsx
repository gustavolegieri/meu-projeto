import prisma from '@delivery/db'
import AddCategorias from './_components/add-categorias'
import EditCategoria from './_components/edit-categoria'
import DeleteCategoria from './_components/delete-categoria'

export default async function CategoriasPage() {
  const categorias = await prisma.categorias.findMany({
    orderBy: { nome: 'asc' }
  })

  return (
    <div className="space-y-6">
      {}
      <div className='flex items-center justify-between'>
        <h1 className='text-2xl font-semibold'>Categorias</h1>
        <AddCategorias />  {}
      </div>

      {}
      {categorias.length === 0 ? (
        <div className='text-center text-muted-foreground'>
          <p>Nenhuma categoria cadastrada</p>
        </div>
      ) : (
        /* Grid de cards */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {categorias.map(categoria => (
            <Card key={categoria.id}>
              <CardHeader>
                <CardTitle>{categoria.nome}</CardTitle>
              </CardHeader>
              <CardFooter>
                <EditCategoria categoria={categoria} />
                <DeleteCategoria categoria={categoria} />
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}