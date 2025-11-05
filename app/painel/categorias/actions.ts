'use server'

import prisma from '@delivery/db'
import { revalidatePath } from 'next/cache'

export async function criarCategoria(formData: FormData) {

  const nome = formData.get('nome') as string


  if (!nome || nome.trim() === '') {
    return { error: 'Nome obrigatório' }
  }


  try {
    await prisma.categorias.create({
      data: {
        nome: nome.trim(),
      },
    })


    revalidatePath('/painel/categorias')
    
    return { success: true }
  } catch (error) {
    return { error: 'Erro ao criar' }
  }
}
export async function editarCategoria(id: string, formData: FormData) {
  const nome = formData.get('nome') as string

  if (!nome?.trim()) {
    return { error: 'Nome obrigatório' }
  }

  try {
    await prisma.categorias.update({
      where: { id },  // ← Qual categoria editar
      data: { nome: nome.trim() },  // ← Novos dados
    })

    revalidatePath('/painel/categorias')
    return { success: true }
  } catch (error) {
    return { error: 'Erro ao editar' }
  }
}

export async function excluirCategoria(id: string) {
  try {
    await prisma.categorias.delete({
      where: { id },  // ← Qual categoria deletar
    })

    revalidatePath('/painel/categorias')
    return { success: true }
  } catch (error) {
    return { error: 'Erro ao excluir' }
  }