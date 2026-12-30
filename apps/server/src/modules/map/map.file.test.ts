import { describe, expect, it } from 'vitest';
import { zoneAt } from './map';
import { parseMapFile } from './map.parser';

const tiles = ['#######', '#..S..#', '#.....#', '#######'];
const office = { id: 'office', name: 'Office', kind: 'office', x: 1, y: 1, width: 2, height: 2 };

describe('parseMapFile', () => {
  it('reads tiles and zones', () => {
    const map = parseMapFile({ tiles, zones: [office] });
    expect(map.width).toBe(7);
    expect(map.spawn).toEqual({ x: 3, y: 1 });
    expect(map.zones).toEqual([office]);
  });

  it('zones are optional', () => {
    expect(parseMapFile({ tiles }).zones).toEqual([]);
  });

  it('rejects a file with the wrong shape', () => {
    expect(() => parseMapFile({ tiles: 'oops' })).toThrow('Invalid map file');
    expect(() => parseMapFile({ tiles, zones: [{ ...office, kind: 'castle' }] })).toThrow(
      'Invalid map file',
    );
  });

  it('rejects duplicated zone ids', () => {
    const other = { ...office, x: 4 };
    expect(() => parseMapFile({ tiles, zones: [office, other] })).toThrow('more than once');
  });

  it('rejects zones outside the map', () => {
    expect(() => parseMapFile({ tiles, zones: [{ ...office, x: 6 }] })).toThrow('outside the map');
  });

  it('rejects overlapping zones', () => {
    const other = { ...office, id: 'other', x: 2, y: 2 };
    expect(() => parseMapFile({ tiles, zones: [office, other] })).toThrow('overlap');
  });
});

describe('zoneAt', () => {
  const map = parseMapFile({ tiles, zones: [office] });

  it('finds the zone that contains a tile', () => {
    expect(zoneAt(map, 1, 1)?.id).toBe('office');
    expect(zoneAt(map, 2, 2)?.id).toBe('office');
  });

  it('returns undefined outside every zone', () => {
    expect(zoneAt(map, 3, 1)).toBeUndefined();
    expect(zoneAt(map, 1, 3)).toBeUndefined();
  });
});
