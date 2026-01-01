# 🧩 Módulo 3 | NextLevel Food

## 📚 O que aprendi

Durante o desenvolvimento do projeto **NextLevel Food** (nome original de Pratos e Papos), aprofundei meus conhecimentos sobre o sistema de **rotas, componentes e ações do servidor (Server Actions)** no **Next.js (App Router)**, além de práticas importantes relacionadas a **metadados, cache e otimização de produção**.

---

### 🗂️ Estrutura e sistema de rotas

Aprendi a **configurar rotas** utilizando o **sistema de arquivos** dentro da pasta `app/`, com o auxílio de nomes de arquivos especiais.
📖 [Documentação: Routing Files](https://nextjs.org/docs/app/getting-started/project-structure#routing-files)

Também explorei as **rotas dinâmicas**, que permitem lidar com caminhos cujos nomes não são conhecidos antecipadamente.
📖 [Documentação: Dynamic Routes](https://nextjs.org/docs/app/getting-started/project-structure#dynamic-routes)

---

### ⚛️ Componentes de servidor e cliente

Descobri que todas as páginas do Next.js são, na verdade, **componentes React padrão**, mas com comportamento especial:

* Por **padrão**, são **componentes de servidor**, executados e renderizados no servidor.
* Só se tornam **componentes de cliente** ao incluir a diretiva `'use client'`.

Isso muda bastante a forma de lidar com dados e efeitos:

* Não é necessário usar `useEffect` para buscar dados — posso fazer a requisição diretamente no componente de servidor.
* Posso misturar componentes de servidor e cliente conforme a necessidade da aplicação (por exemplo, formulários interativos, hooks, animações etc).

---

### ⚙️ Server Actions

As **Server Actions** são funções assíncronas que executam no servidor e precisam declarar `'use server'`.
Podem ser usadas diretamente em elementos `<form>` como manipuladores de envio (`action`), simplificando a integração entre **frontend e backend** sem criar APIs separadas.

Exemplo prático (`app/meals/share/page.jsx`):

```js
'use client';

import { useActionState } from 'react';
import ImagePicker from '@/components/meals/image-picker';
import { shareMeal } from '@/lib/actions';
import classes from './page.module.css';

export default function ShareMealPage() {
  const [state, formAction, pending] = useActionState(shareMeal, { message: null });

  return (
    <main className={classes.main}>
      <form className={classes.form} action={formAction}>
        <input type="text" name="name" required />
        <input type="email" name="email" required />
        <input type="text" name="title" required />
        <ImagePicker label="Your image" name="image" />
        <div className={classes.actions}>
          {state?.message && <p>{state.message}</p>}
          <button type="submit" disabled={pending}>
            {pending ? 'Submitting...' : 'Share Meal'}
          </button>
        </div>
      </form>
    </main>
  );
}
```

A função `shareMeal()` é uma **Server Action** declarada no servidor, podendo validar dados, salvar no banco e atualizar páginas com `revalidatePath`:

```js
'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { saveMeal } from './meals';

export async function shareMeal(prevState, formData) {
  const meal = {
    title: formData.get('title'),
    creator: formData.get('name'),
    creator_email: formData.get('email'),
    summary: formData.get('summary'),
    instructions: formData.get('instructions'),
    image: formData.get('image'),
  };

  // Validação de campos
  if (!meal.title || !meal.image || meal.image.size === 0) {
    return { message: 'Invalid input.' };
  }

  await saveMeal(meal);

  // Revalida cache e redireciona
  revalidatePath('/meals', 'page');
  redirect('/meals');
}
```

> 💡 **useActionState** é especialmente útil para capturar o estado retornado pelas Server Actions e atualizar a UI reativamente (ex.: mensagens de erro, loading, sucesso).

---

### ⏳ Estado de envio de formulários

Aprendi a usar o **hook `useFormStatus`**, que permite detectar se um formulário está sendo enviado, para controlar botões de loading e mensagens de status na interface.

---

### 🚀 Cache e revalidação

O Next.js aplica **cache agressivo por padrão**, otimizando o desempenho.
Para garantir que os dados exibidos estejam sempre atualizados após uma ação (como o envio de um novo "meal"), utilizo:

```js
import { revalidatePath } from 'next/cache';
```

Isso força a atualização das páginas ou caminhos afetados.

📖 [Documentação: revalidatePath](https://nextjs.org/docs/app/api-reference/functions/revalidatePath#revalidating-a-page-path)

---

### 🧭 Modo de produção

Aprendi que **testar apenas em modo de desenvolvimento pode ser enganoso** — certos comportamentos, como cache e carregamento de dados, se comportam de maneira diferente em **modo de produção**.
Alguns dados podem até **não aparecer** se não forem corretamente tratados.

---

### 🧠 Metadados (SEO e Open Graph)

Também explorei a configuração de **metadados estáticos e dinâmicos** diretamente em cada página ou layout:

**Exemplo de metadados globais (`app/layout.jsx`):**

```js
export const metadata = {
  title: 'Pratos e Papos',
  description: 'Delicious meals, shared by a food-loving community.',
  keywords: ['Next.js', 'React', 'JavaScript'],
  applicationName: 'Pratos e Papos',
  authors: [{ name: 'Leandro Medvedev', url: 'https://github.com/leandromedvedev' }],
  creator: 'Maximilian Schwarzmüller',
  publisher: 'Leandro Medvedev',
};
```

**Exemplo de metadados de página (`app/meals/page.jsx`):**

```js
export const metadata = {
  title: 'All Meals',
  description: 'Browse the delicious meals shared by our vibrant community.',
};
```

Esses metadados são utilizados automaticamente para **SEO, compartilhamento em redes sociais e otimização de performance.**

---

## 🧩 Conclusão

O **Módulo 3 — NextLevel Food** consolidou conhecimentos essenciais sobre o **App Router** e a **arquitetura moderna do Next.js**:

✅ Rotas dinâmicas com base no sistema de arquivos
✅ Server Components e Client Components
✅ Server Actions e gerenciamento de formulários
✅ Cache e revalidação de dados
✅ Metadados e SEO
✅ Testes e comportamento em produção

> Este módulo marcou a transição do uso básico do Next.js para o entendimento profundo de como o **servidor, o cliente e o cache** trabalham juntos para entregar uma aplicação **performática, escalável e moderna.**
