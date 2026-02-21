import type { Metadata } from 'next';
import { Forum, Roboto_Serif } from 'next/font/google';
import './globals.css';

const forum = Forum({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-forum',
  display: 'swap',
});

const robotoSerif = Roboto_Serif({
  subsets: ['latin'],
  variable: '--font-roboto-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Habit Tracker',
  description: 'Track your habits week by week',
  icons: {
    icon: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${forum.variable} ${robotoSerif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
