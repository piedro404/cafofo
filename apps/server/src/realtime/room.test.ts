import { beforeEach, describe, expect, it } from 'vitest';
import { parseMapGrid } from '@/modules/map/map.parser';
import { Room } from './room';

// 5x5 open floor with walls around it. Spawn in the middle.
const map = parseMapGrid(`
#######
#.....#
#.....#
#..S..#
#.....#
#.....#
#######
`);

describe('Room', () => {
  let room: Room;

  beforeEach(() => {
    room = new Room(map);
  });

  it('adds a player at the spawn point, facing down', () => {
    const player = room.join('p1', 'Pedro');

    expect(player).toEqual({ id: 'p1', name: 'Pedro', x: 3, y: 3, facing: 'down' });
    expect(room.list()).toHaveLength(1);
  });

  it('replaces the player when the id is already in the room', () => {
    room.join('p1', 'Pedro');
    const player = room.join('p1', 'Alice');

    expect(player).toEqual({ id: 'p1', name: 'Alice', x: 3, y: 3, facing: 'down' });
    expect(room.list()).toHaveLength(1);
  });

  it('removes a player from the room and returns true', () => {
    room.join('p1', 'Pedro');
    const left = room.leave('p1');

    expect(left).toBe(true);
    expect(room.list()).toHaveLength(0);
  });

  it('leave returns false for an unknown id', () => {
    room.join('p1', 'Pedro');
    const left = room.leave('p2');

    expect(left).toBe(false);
    expect(room.list()).toHaveLength(1);
  });

  it('moves a player in the room', () => {
    room.join('p1', 'Pedro');
    const movedPlayer = room.move('p1', 'up');

    expect(movedPlayer).toEqual({ id: 'p1', name: 'Pedro', x: 3, y: 2, facing: 'up' });
  });

  it('returns undefined when moving an unknown player', () => {
    const movedPlayer = room.move('p2', 'up');

    expect(movedPlayer).toBeUndefined();
  });

  it('walking into a wall keeps the position but changes facing', () => {
    const wallRoom = new Room(parseMapGrid('###\n#S#\n###'));
    wallRoom.join('p1', 'Pedro');
    const movedPlayer = wallRoom.move('p1', 'up');

    expect(movedPlayer).toEqual({ id: 'p1', name: 'Pedro', x: 1, y: 1, facing: 'up' });
  });

  it('turn changes the facing and keeps the position', () => {
    room.join('p1', 'Pedro');
    const turnedPlayer = room.turn('p1', 'left');

    expect(turnedPlayer).toEqual({ id: 'p1', name: 'Pedro', x: 3, y: 3, facing: 'left' });
  });

  it('turn returns undefined for an unknown id', () => {
    const turnedPlayer = room.turn('p2', 'left');

    expect(turnedPlayer).toBeUndefined();
  });

  it('list returns every player in the room', () => {
    room.join('p1', 'Pedro');
    room.join('p2', 'Alice');

    expect(room.list()).toEqual([
      { id: 'p1', name: 'Pedro', x: 3, y: 3, facing: 'down' },
      { id: 'p2', name: 'Alice', x: 3, y: 3, facing: 'down' },
    ]);
  });
});
