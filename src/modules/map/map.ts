import type { Tile } from '@/protocol';

export type ZoneKind = 'office' | 'room' | 'desk';

export type Zone = {
  id: string;
  name: string;
  kind: ZoneKind;
  x: number;
  y: number;
  width: number;
  height: number;
};

export type GameMap = {
  width: number;
  height: number;
  tiles: Tile[];
  spawn: {
    x: number;
    y: number;
  };
  zones: Zone[];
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

export function zoneAt(map: GameMap, x: number, y: number): Zone | undefined {
  return map.zones.find((zone) => {
    return x >= zone.x && x < zone.x + zone.width && y >= zone.y && y < zone.y + zone.height;
  });
}

export type { Tile };
