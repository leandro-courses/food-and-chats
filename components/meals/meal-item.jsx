import Image from 'next/image';
import Link from 'next/link';

import classes from './meal-item.module.css';

export default function MealItem({ title, slug, image, summary, creator }) {
  return (
    <article className={classes.meal}>
      <header>
        <div className={classes.image}>
          <Image src={image} alt={title} fill loading="eager" unoptimized />
          {/* fill substitui width e height. Ótimo quando não sei exatamente as dimensões da imagem a renderizar, já que neste caso as imagens serão compartilhadas pelo usuário (upload). */}
        </div>
        <div className={classes.headerText}>
          <h2>{title}</h2>
          <p>por {creator}</p>
        </div>
      </header>
      <div className={classes.content}>
        <p className={classes.summary}>{summary}</p>
        <div className={classes.actions}>
          <Link href={`/meals/${slug}`}>Ver Detalhes</Link>
        </div>
      </div>
    </article>
  );
}
