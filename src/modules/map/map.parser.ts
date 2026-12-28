import type { GameMap, Tile } from './map';

export function parseMapGrid(text: string): GameMap {
  const lines = text
    .trim()
    .split('\n')
    .map((line) => line.trimEnd())
    .filter((line) => line.length > 0);
  const height = lines.length;

  if (height === 0 || lines[0] === undefined) {
    throw new Error('Map grid cannot be empty');
  }

  const width = lines[0].length;
  const tiles: Tile[] = [];

  let spawn: { x: number; y: number } | null = null;

  for (const [y, line] of lines.entries()) {
    if (line.length !== width) {
      throw new Error(`Row ${y + 1} has ${line.length} tiles, expected ${width}`);
    }

    for (let x = 0; x < width; x++) {
      const char = line[x];

      switch (char) {
        case '#':
          tiles.push('wall');
          break;
        case '.':
          tiles.push('floor');
          break;
        case 'S':
          if (spawn) {
            throw new Error(
              `Map grid has more than one spawn point: second at row ${y + 1}, column ${x + 1}`,
            );
          }
          spawn = { x, y };
          tiles.push('floor');
          break;
        default:
          throw new Error(`Invalid character "${char}" at row ${y + 1}, column ${x + 1}`);
      }
    }
  }

  if (!spawn) {
    throw new Error('Map grid has no spawn point');
  }

  return { width, height, tiles, spawn };
}
