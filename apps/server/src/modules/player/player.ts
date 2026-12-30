import type { Direction } from '@cafofo/protocol';

export type Player = {
  id: string;
  name: string;
  x: number;
  y: number;
  facing: Direction;
};
