import Image from 'next/image';

import communityIcon from '@/assets/icons/community.png';
import eventsIcon from '@/assets/icons/events.png';
import mealIcon from '@/assets/icons/meal.png';
import classes from './page.module.css';

export default function CommunityPage() {
  return (
    <>
      <header className={classes.header}>
        <h1>
          Uma paixão em comum: <span className={classes.highlight}>Comida</span>
        </h1>
        <p>Junte-se à nossa comunidade e compartilhe suas receitas favoritas!</p>
      </header>
      <main className={classes.main}>
        <h2>Benefícios da Comunidade</h2>

        <ul className={classes.perks}>
          <li>
            <Image src={mealIcon} alt="A delicious meal" />
            <p>Compartilhe e descubra receitas</p>
          </li>
          <li>
            <Image src={communityIcon} alt="A crowd of people, cooking" />
            <p>Encontre novos amigos e pessoas com interesses em comum</p>
          </li>
          <li>
            <Image src={eventsIcon} alt="A crowd of people at a cooking event" />
            <p>Participe de eventos exclusivos</p>
          </li>
        </ul>
      </main>
    </>
  );
}
