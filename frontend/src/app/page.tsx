import WeekView from '@/components/WeekView';
import QuoteOfTheDay from '@/components/QuoteOfTheDay';
import HeaderWithUser from '@/components/HeaderWithUser';

export default function Home() {
  return (
    <main className="main">
      <HeaderWithUser />
      <WeekView />
      <QuoteOfTheDay />
    </main>
  );
}
