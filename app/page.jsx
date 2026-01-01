import Link from 'next/link';

import ImageSlideshow from '@/components/images/image-slideshow';
import classes from './page.module.css';

export default function Home() {
  return (
    <>
      <header className={classes.header}>
        <div className={classes.slideshow}>
          <ImageSlideshow />
        </div>
        <div>
          <div className={classes.hero}>
            <h1>Um lugar para quem ama cozinhar e compartilhar.</h1>
            <p>Experimente e compartilhe comidas do mundo todo.</p>
          </div>
          <div className={classes.cta}>
            <Link href="/community">Junte-se à Comunidade</Link>
            <Link href="/meals">Explorar Refeições</Link>
          </div>
        </div>
      </header>
      <main>
        <section className={classes.section}>
          <h2>Como funciona</h2>
          <p>
            <strong>Pratos e Papos</strong> é uma plataforma criada para amantes da gastronomia.
            Aqui você pode compartilhar suas receitas favoritas, descobrir novos sabores e trocar
            experiências com pessoas que têm a mesma paixão por cozinhar.
          </p>
        </section>

        <section className={classes.section}>
          <h2>Por que Pratos e Papos?</h2>
          <p>
            Porque cozinhar é mais divertido quando é compartilhado! Na{' '}
            <strong>Pratos e Papos</strong>, cada receita é uma conversa e cada prato conta uma
            história. Descubra, inspire-se e faça parte dessa comunidade cheia de sabor.
          </p>
        </section>
      </main>
    </>
  );
}
