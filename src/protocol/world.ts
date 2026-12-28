export type Tile = 'floor' | 'wall';

export type WorldInfo = {
  width: number;
  height: number;
  tiles: Tile[]; // row by row: index = y * width + x
};
