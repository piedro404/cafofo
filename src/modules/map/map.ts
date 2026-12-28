import type { Tile } from '@/protocol';

export type GameMap = {
  width: number;
  height: number;
  tiles: Tile[];
  spawn: {
    x: number;
    y: number;
  };
};

export function tileAt(map: GameMap, x: number, y: number): Tile | undefined {
  if (x < 0 || x >= map.width || y < 0 || y >= map.height) {
    return undefined;
  }

  return map.tiles[y * map.width + x];
}

export function isWalkable(map: GameMap, x: number, y: number): boolean {
  const tile = tileAt(map, x, y);
  if (!tile) {
    return false;
  }

  return tile === 'floor';
}

export type { Tile };
