import Image from 'next/image';
import Link from 'next/link';

import logoImg from '@/assets/logo.png';
import MainHeaderBackground from './main-header-background';
import classes from './main-header.module.css';
import NavLink from './nav-link';

export default function MainHeader() {
  return (
    <>
      <MainHeaderBackground />
      <header className={classes.header}>
        <Link className={classes.logo} href="/">
          <Image src={logoImg} alt="A plate with food on it" loading="eager" />
          Pratos e Papos
        </Link>

        <nav className={classes.nav}>
          <ul>
            <li>
              <NavLink children="Refeições" href="/meals" />
            </li>
            <li>
              <NavLink children="Comunidade" href="/community" />
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
