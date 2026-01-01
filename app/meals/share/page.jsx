'use client';

import { useActionState, useEffect, useRef, useState } from 'react';

import ImagePicker from '@/components/meals/image-picker';
import { shareMeal } from '@/lib/actions';
import classes from './page.module.css';

export default function ShareMealPage() {
  const [isFormValid, setIsFormValid] = useState(false);
  const [state, formAction, pending] = useActionState(shareMeal, { message: null });
  const formRef = useRef(); // Veja explicação em ./USE_REF.md

  useEffect(() => {
    const form = formRef.current;

    function validateForm() {
      setIsFormValid(form.checkValidity());
    }

    form.addEventListener('input', validateForm);
    form.addEventListener('change', validateForm);

    validateForm();

    return () => {
      form.removeEventListener('input', validateForm);
      form.removeEventListener('change', validateForm);
    };
  }, []);

  return (
    <>
      <header className={classes.header}>
        <h1>
          Compartilhe sua <span className={classes.highlight}>refeição favorita</span>
        </h1>
        <p>Ou qualquer outra refeição que você ache que deva ser compartilhada!</p>
      </header>
      <main className={classes.main}>
        <form className={classes.form} ref={formRef} action={formAction}>
          <div className={classes.row}>
            <p>
              <label htmlFor="name">Seu nome</label>
              <input id="name" name="name" required />
            </p>
            <p>
              <label htmlFor="email">Seu e-mail</label>
              <input type="email" id="email" name="email" required />
            </p>
          </div>
          <p>
            <label htmlFor="title">Título</label>
            <input id="title" name="title" required />
          </p>
          <p>
            <label htmlFor="summary">Breve resumo</label>
            <input id="summary" name="summary" required />
          </p>
          <p>
            <label htmlFor="instructions">Instruções</label>
            <textarea id="instructions" name="instructions" rows="10" required></textarea>
          </p>
          <ImagePicker label="Your image" name="image" />
          <div className={classes.actions}>
            {state?.message && <p>{state.message}</p>}
            <button type="submit" disabled={!isFormValid || pending}>
              {pending ? 'Enviando...' : 'Compartilhar Refeição'}
            </button>
          </div>
        </form>
      </main>
    </>
  );
}
