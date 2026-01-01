'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

import { saveMeal } from './meals';

const mealSchema = z.object({
  title: z.string().min(3, 'O título deve ter pelo menos 3 caracteres.'),
  creator: z.string().min(1, 'O nome é obrigatório.'),
  creator_email: z.string().email('E-mail inválido.'),
  summary: z.string().min(10, 'O resumo deve ser mais detalhado.'),
  instructions: z.string().min(10, 'Instruções muito curtas.'),
  image: z
    .instanceof(File, { message: 'Imagem obrigatória.' })
    .refine(file => file.size > 0, 'O arquivo está vazio.')
    .refine(file => file.type.startsWith('image/'), 'Apenas imagens são permitidas.')
    .refine(file => file.size < 5 * 1024 * 1024, 'A imagem deve ter no máximo 5MB.'),
});

export async function shareMeal(prevState, formData) {
  const rawData = {
    title: formData.get('title'),
    creator: formData.get('name'),
    creator_email: formData.get('email'),
    summary: formData.get('summary'),
    instructions: formData.get('instructions'),
    image: formData.get('image'),
  };

  const result = mealSchema.safeParse(rawData);

  if (!result.success) {
    const errorMessages = result.error.errors.map(e => e.message).join(', ');

    return {
      message: `Erro na validação: ${errorMessages}`,
    };
  }

  await saveMeal(result.data);

  // LIMPEZA DE CACHE (CRUCIAL)
  // Diz ao Next.js: "A lista de refeições mudou. Jogue fora o HTML velho."
  revalidatePath('/meals');
  redirect('/meals');
}
