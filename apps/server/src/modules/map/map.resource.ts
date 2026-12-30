import type { WorldInfo } from '@cafofo/protocol';
import type { GameMap } from './map';

export function toWorldInfo(map: GameMap): WorldInfo {
  return {
    width: map.width,
    height: map.height,
    tiles: [...map.tiles],
    zones: map.zones.map((zone) => ({
      id: zone.id,
      name: zone.name,
      kind: zone.kind,
      x: zone.x,
      y: zone.y,
      width: zone.width,
      height: zone.height,
    })),
  };
}
