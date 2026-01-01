import Link from 'next/link';
import { Suspense } from 'react';

import MealsGrid from '@/components/meals/meals-grid';
import { getMeals } from '@/lib/meals';
import classes from './page.module.css';

export const metadata = {
  title: 'All Meals',
  description: 'Browse the delicious meals shared by our vibrant community.',
};

async function Meals() {
  const meals = await getMeals();

  return <MealsGrid meals={meals} />;
}

export default function MealsPage() {
  return (
    <>
      <header className={classes.header}>
        <h1>
          Receitas deliciosas, criadas <span className={classes.highlight}>por você</span>
        </h1>
        <p>Escolha sua receita favorita e prepare você mesmo. É fácil e divertido!</p>
        <p className={classes.cta}>
          <Link href="/meals/share">Compartilhe Sua Receita Favorita</Link>
        </p>
      </header>
      <main className={classes.main}>
        <Suspense fallback={<p className={classes.loading}>Buscando refeições...</p>}>
          <Meals />
        </Suspense>
      </main>
    </>
  );
}
