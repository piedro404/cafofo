import { describe, expect, it } from 'vitest';
import { isWalkable } from './map';
import { parseMapGrid } from './map.parser';

const grid = `
#####
#.S.#
#.#.#
#####
`;

describe('parseMapGrid', () => {
  it('reads size, tiles and spawn', () => {
    const map = parseMapGrid(grid);
    expect(map.width).toBe(5);
    expect(map.height).toBe(4);
    expect(map.spawn).toEqual({ x: 2, y: 1 });
    expect(map.tiles).toHaveLength(20);
  });

  it('walls are not walkable, floor and spawn are', () => {
    const map = parseMapGrid(grid);
    expect(isWalkable(map, 0, 0)).toBe(false);
    expect(isWalkable(map, 2, 2)).toBe(false);
    expect(isWalkable(map, 1, 1)).toBe(true);
    expect(isWalkable(map, 2, 1)).toBe(true);
  });

  it('outside the map is not walkable', () => {
    const map = parseMapGrid(grid);
    expect(isWalkable(map, -1, 0)).toBe(false);
    expect(isWalkable(map, 5, 0)).toBe(false);
  });

  it('rejects invalid maps with a clear message', () => {
    expect(() => parseMapGrid('')).toThrow('empty');
    expect(() => parseMapGrid('##S\n#')).toThrow('Row 2 has 1 tiles, expected 3');
    expect(() => parseMapGrid('#S?')).toThrow('"?" at row 1, column 3');
    expect(() => parseMapGrid('#..')).toThrow('no spawn');
    expect(() => parseMapGrid('SS')).toThrow(
      'more than one spawn point: second at row 1, column 2',
    );
  });

  it('accepts Windows line endings', () => {
    expect(parseMapGrid('#S#\r\n###\r\n').width).toBe(3);
  });
});
