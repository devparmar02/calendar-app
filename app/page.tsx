import InteractiveCalendar from '../components/calendar/InteractiveCalendar';

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--color-bg)] text-[var(--color-ink)] selection:bg-blue-100">
      <InteractiveCalendar />
    </main>
  );
}
