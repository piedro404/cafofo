import { JoinScreen } from '@/features/join/JoinScreen';
import { World } from '@/features/world/World';
import { useGameStore } from '@/store/game-store';
import { ZoneLabel } from '@/features/world/ZoneLabel';

export function App() {
  const status = useGameStore((s) => s.status);

  if (status !== 'connected') return <JoinScreen />;

  return (
    <main className="bg-highlight flex min-h-screen flex-col items-center justify-center gap-4">
      <ZoneLabel />
      <World />
    </main>
  );
}
