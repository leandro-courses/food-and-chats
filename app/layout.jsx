import MainHeader from '@/components/main-header/main-header';
import './globals.css';

export const metadata = {
  title: 'Pratos e Papos',
  description: 'Delicious meals, shared by a food-loving community.',
  keywords: ['Next.js', 'React', 'JavaScript'],
  applicationName: 'Pratos e Papos',
  authors: [{ name: 'Leandro Medvedev', url: 'https://github.com/leandromedvedev' }],
  creator: 'Maximilian Schwarzmüller',
  publisher: 'Leandro Medvedev',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>
        <MainHeader />
        {children}
      </body>
    </html>
  );
}
