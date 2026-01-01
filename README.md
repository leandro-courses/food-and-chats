# 🍽️ Pratos e Papos

> **Plataforma Next.js 16 para entusiastas da culinária compartilharem receitas, descobrirem sabores e conectarem-se.**

## 📖 Visão Geral

**Pratos e Papos** é uma aplicação web comunitária construída com **Next.js 16 (App Router)**. Resolve a dispersão de receitas oferecendo um hub centralizado e performático.

Diferente de sites estáticos, utiliza **Server Actions** para interação fluida e lógica de revalidação (ISR) sob demanda, mantendo o conteúdo fresco sem sacrificar a velocidade.

## 🏗️ Arquitetura

O sistema segue uma arquitetura monolítica otimizada para a Edge, separando rigidamente *Server* e *Client Components*.

```mermaid
graph TD
    User((Usuário)) -->|Request HTTP| NextServer[Servidor Next.js]

    subgraph "Application Layer"
        NextServer -->|Roteamento| AppRouter[App Router /app]
        AppRouter -->|Fetch| DAL[Data Access Layer /lib]
        AppRouter -->|Mutate| Actions[Server Actions /lib]
    end

    subgraph "Data Layer"
        DAL -->|Query| SQLite[(SQLite DB)]
        Actions -->|Write Metadados| SQLite
        Actions -->|Write Binário| FS[File System /public]
    end
```

### 🌳 Árvore de Componentes (Hierarquia Lógica)

Visualização de como os componentes principais se aninham e onde a interatividade (Client) ocorre.

```text
RootLayout (Server)
├── MainHeader (Server)
│   ├── MainHeaderBackground (Server - SVG)
│   └── NavLink (Client - usePathname Hook)
└── {children}
    ├── HomePage (Server)
    │   └── ImageSlideshow (Client - useEffect/Interval)
    ├── MealsPage (Server - Async/Suspense)
    │   └── MealsGrid (Server)
    │       └── MealItem (Server)
    └── ShareMealPage (Client - Form State)
        └── ImagePicker (Client - Event Handling)
```

## 🛠️ Stack Tecnológico

* **Core:** Next.js 16.1.1, React 18.
* **Banco de Dados:** SQLite (via `better-sqlite3` para performance síncrona).
* **Estilo:** CSS Modules (Escopo local para manutenibilidade).
* **Segurança:** `xss` para sanitização, `slugify` para normalização de URLs.
* **Formulários:** React Server Actions (`useActionState`).

## ✨ Funcionalidades Chave

* **Roteamento Dinâmico:** URLs amigáveis para SEO (`/meals/[slug]`).
* **Upload de Imagens:** Implementação customizada (Referência no DB + Arquivo no FS).
* **Server-Side Rendering (SSR):** Carregamento inicial rápido.
* **Validação:** Chain de validação no servidor garantindo integridade.

## 🚀 Como Rodar

### Pré-requisitos

* Node.js 18+

### Instalação

1. **Clone o repositório:**
```bash
git clone https://github.com/leandro-courses/pratos-e-papos.git
cd pratos-e-papos
```

2. **Instale as dependências:**

```bash
npm install
```

3. **Inicialize o Banco de Dados:**

* Cria o arquivo `meals.db` e popula com dados iniciais.

```bash
node initdb.js
```

4. **Inicie o servidor de desenvolvimento:**

```bash
npm run dev
```

5. Acesse [http://localhost:3000](https://www.google.com/search?q=http://localhost:3000).

## 🧠 Decisões de Engenharia

### 1. Estratégia de Armazenamento de Imagens

Optamos por **armazenamento em sistema de arquivos** em vez de BLOB no banco.

* **Por quê?** Bancos relacionais não são otimizados para arquivos binários pesados. Guardar apenas o caminho (`/images/burger.jpg`) mantém o banco leve e as queries rápidas.

* **Implementação:** Veja `lib/meals.js`.

### 2. Server Actions para Mutações

Substituímos API Routes tradicionais por **Server Actions**.

* **Benefício:** Chamada direta de funções do servidor via `<form>`, funcionamento sem JS (progressive enhancement) e revalidação automática de cache (`revalidatePath`).

* **Padrão:** `lib/actions.js`.

### 3. Suspense & Streaming

A aplicação utiliza fronteiras de `Suspense`.

* **Efeito:** O shell da aplicação carrega instantaneamente, enquanto o grid de refeições (pesado) exibe um estado de carregamento granular (`loading-out.jsx`).

## 🤝 Contribuição

1. Fork o projeto.
2. Crie sua feature branch (`git checkout -b feat/nova-feature`).
3. Commit suas mudanças (`git commit -m 'feat: adiciona nova feature'`).
4. Push para a branch (`git push origin feat/nova-feature`).
5. Abra um Pull Request.

---

_Desenvolvido com ❤️ por [Leandro Medvedev](https://github.com/leandromedvedev)_
