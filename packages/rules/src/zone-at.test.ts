import { describe, expect, it } from 'vitest';
import { zoneAt } from './zone-at';

const zones = [{ id: 'room', name: 'Room', x: 1, y: 0, width: 2, height: 1 }];

describe('zoneAt', () => {
  it('finds the zone that covers a tile', () => {
    expect(zoneAt(zones, 1, 0)?.name).toBe('Room');
    expect(zoneAt(zones, 2, 0)?.name).toBe('Room');
  });

  it('returns undefined on open floor', () => {
    expect(zoneAt(zones, 0, 0)).toBeUndefined();
    expect(zoneAt(zones, 3, 0)).toBeUndefined();
    expect(zoneAt(zones, 1, 1)).toBeUndefined();
  });
});
