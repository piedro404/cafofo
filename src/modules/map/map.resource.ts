import type { WorldInfo } from '@/protocol';
import type { GameMap } from './map';

export function toWorldInfo(map: GameMap): WorldInfo {
  return {
    width: map.width,
    height: map.height,
    tiles: [...map.tiles],
  };
}
