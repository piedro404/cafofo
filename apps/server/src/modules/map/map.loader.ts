import { readFileSync } from 'node:fs';
import type { GameMap } from './map';
import { parseMapFile } from './map.parser';

export function loadMap(path: string): GameMap {
  try {
    return parseMapFile(JSON.parse(readFileSync(path, 'utf-8')));
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);

    throw new Error(`Failed to load map from "${path}": ${reason}`);
  }
}
