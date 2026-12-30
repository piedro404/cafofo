import type { WorldInfo, ZoneInfo } from '@cafofo/protocol';

// Which zone covers the tile (x, y), if any. Zones never overlap, so there is at most one.
export function zoneAt(world: WorldInfo, x: number, y: number): ZoneInfo | undefined {
  for (const zone of world.zones) {
    if (x >= zone.x && x < zone.x + zone.width && y >= zone.y && y < zone.y + zone.height) {
      return zone;
    }
  }
  return undefined;
}
