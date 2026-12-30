export type Tile = 'floor' | 'wall';

export type ZoneKind = 'office' | 'room' | 'desk';

export type ZoneInfo = {
  id: string;
  name: string;
  kind: ZoneKind;
  x: number;
  y: number;
  width: number;
  height: number;
};

export type WorldInfo = {
  width: number;
  height: number;
  tiles: Tile[]; // row by row: index = y * width + x
  zones: ZoneInfo[];
};
