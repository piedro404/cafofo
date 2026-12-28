import { JoinScreen } from '@/features/join/JoinScreen';
import { World } from '@/features/world/World';
import { useGameStore } from '@/store/game-store';

export function App() {
  const status = useGameStore((s) => s.status);

  if (status !== 'connected') return <JoinScreen />;

  return (
    <main className="bg-highlight flex min-h-screen items-center justify-center">
      <World />
    </main>
  );
}
