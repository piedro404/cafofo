// Anything with a position and a size. ZoneInfo (web) and Zone (server) both fit.
export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

// Which zone covers the tile (x, y), if any. Zones never overlap, so there is at most one.
export function zoneAt<Z extends Rect>(zones: readonly Z[], x: number, y: number): Z | undefined {
  for (const zone of zones) {
    if (x >= zone.x && x < zone.x + zone.width && y >= zone.y && y < zone.y + zone.height) {
      return zone;
    }
  }
  return undefined;
}
