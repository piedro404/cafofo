import { describe, expect, it } from 'vitest';
import type { WorldInfo } from '@cafofo/protocol';
import { zoneAt } from './zone-at';

const world: WorldInfo = {
  width: 4,
  height: 2,
  tiles: Array(8).fill('floor'),
  zones: [{ id: 'room', name: 'Room', kind: 'room', x: 1, y: 0, width: 2, height: 1 }],
};

describe('zoneAt', () => {
  it('finds the zone that covers a tile', () => {
    expect(zoneAt(world, 1, 0)?.name).toBe('Room');
    expect(zoneAt(world, 2, 0)?.name).toBe('Room');
  });

  it('returns undefined on open floor', () => {
    expect(zoneAt(world, 0, 0)).toBeUndefined();
    expect(zoneAt(world, 3, 0)).toBeUndefined();
    expect(zoneAt(world, 1, 1)).toBeUndefined();
  });
});
