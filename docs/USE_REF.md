Aqui vai uma **visualização detalhada e didática** mostrando **como o `useRef` se comporta internamente** no React, passo a passo, antes, durante e depois do render.

---

## 🔍 1. Declaração do `useRef`

```js
const formRef = useRef();
```

👉 React cria um **objeto estável** com o formato:

```js
formRef = {
  current: undefined // inicializa vazio
}
```

Esse objeto é **imutável em si**, mas sua propriedade `.current` **pode ser alterada** livremente sem causar re-renderizações.

---

## 🧱 2. Renderização inicial (Primeiro render)

Quando o React chega ao seu JSX:

```jsx
<form ref={formRef}>
  ...
</form>
```

➡️ O React **ainda não montou o elemento no DOM**, então `formRef.current` continua `undefined`.

---

## ⚙️ 3. Montagem no DOM (fase “commit”)

Assim que o React monta o `<form>` no DOM real do navegador:

```txt
<form> ... </form>
```

O React executa internamente algo equivalente a:

```js
formRef.current = document.querySelector('form'); // referência real ao elemento
```

Agora `formRef.current` aponta diretamente para o **objeto HTMLFormElement** correspondente ao seu `<form>`.

---

## 🔁 4. Uso dentro do `useEffect`

Seu efeito:

```js
useEffect(() => {
  const form = formRef.current; // DOM real aqui ✅
  function validateForm() {
    setIsFormValid(form.checkValidity());
  }

  form.addEventListener('input', validateForm);
  form.addEventListener('change', validateForm);

  validateForm(); // checa logo no início

  return () => {
    form.removeEventListener('input', validateForm);
    form.removeEventListener('change', validateForm);
  };
}, []);
```

✨ Aqui o `useRef` já “conecta” seu React ao DOM real —
permitindo usar **APIs nativas** (`checkValidity`, `addEventListener`, etc.), tudo **sem precisar re-renderizar** o componente.

---

## 🧭 5. Ciclo completo visualizado

```
┌──────────────────────────────┐
│ React inicializa componente  │
└────────────┬─────────────────┘
             │
             ▼
    const formRef = useRef()
             │
             │ formRef.current = undefined
             ▼
┌──────────────────────────────────────┐
│ React monta <form ref={formRef}>     │
│ e atribui formRef.current = <form>   │
└──────────────────────────────────────┘
             │
             ▼
  useEffect(() => { ... formRef.current ... })
             │
             ▼
   ⛓️ Interação direta com DOM real
   ⛓️ Leitura e validação do formulário
   ⛓️ Nenhum re-render é disparado
```

---

## 💡 Resumo conceitual

| Fase                          | Estado de `formRef.current` | O que acontece                                |
| ----------------------------- | --------------------------- | --------------------------------------------- |
| Antes do render               | `undefined`                 | React ainda não criou o elemento              |
| Após montagem                 | `<form>` (DOM real)         | React conecta o ref ao elemento               |
| Durante o efeito              | Acesso direto ao DOM        | Pode ler/editar o elemento HTML               |
| Atualização de estado via ref | **Não causa re-render**     | Ideal para casos onde o valor não afeta o JSX |

---

## 🧠 Analogia simples

Pense no `useRef` como um **“ponteiro fixo” para o elemento real**:

> Você cria a “caixa” (`useRef`) e o React coloca dentro dela a **referência real** do `<form>` assim que ele é montado.
>
> Você pode abrir a caixa e olhar o que tem dentro (`formRef.current`), mas abrir a caixa **não muda o visual do componente**.
