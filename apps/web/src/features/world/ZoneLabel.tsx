import { useGameStore } from '@/store/game-store';
import { zoneAt } from '@cafofo/rules';

export function ZoneLabel() {
  const zoneName = useGameStore((state) => {
    const me = state.selfId ? state.players[state.selfId] : undefined;
    if (!me || !state.world) return null;
    return zoneAt(state.world.zones, me.x, me.y)?.name ?? null;
  });

  return (
    <p className="font-pixel text-outline text-xs">
      {zoneName ? `you are in: ${zoneName}` : 'open floor'}
    </p>
  );
}
