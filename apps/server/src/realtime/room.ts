import { isWalkable, type GameMap } from '@/modules/map/map';
import type { Player } from '@/modules/player/player';
import { nextPosition } from '@/modules/player/player.movement';
import type { Direction } from '@cafofo/protocol';

export class Room {
  private readonly players = new Map<string, Player>();

  constructor(readonly map: GameMap) {}

  join(id: string, name: string): Player {
    const player: Player = {
      id,
      name,
      x: this.map.spawn.x,
      y: this.map.spawn.y,
      facing: 'down',
    };
    this.players.set(id, player);
    return player;
  }

  leave(id: string): boolean {
    return this.players.delete(id);
  }

  move(id: string, direction: Direction): Player | undefined {
    const player = this.players.get(id);
    if (!player) return undefined;

    const step = nextPosition({ x: player.x, y: player.y }, direction, this.map);
    if (isWalkable(this.map, step.x, step.y)) {
      player.x = step.x;
      player.y = step.y;
    }

    player.facing = direction;
    return player;
  }

  turn(id: string, direction: Direction): Player | undefined {
    const player = this.players.get(id);
    if (!player) return undefined;

    player.facing = direction;
    return player;
  }

  list(): Player[] {
    return Array.from(this.players.values());
  }

  getPlayer(id: string): Player | undefined {
    return this.players.get(id);
  }
}
