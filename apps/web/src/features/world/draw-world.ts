import type { Direction, PlayerState, WorldInfo, ZoneKind } from '@cafofo/protocol';

export const TILE_SIZE = 20;

const COLORS = {
  floor: '#fafdff',
  grid: 'rgba(38, 43, 68, 0.08)',
  outline: '#262b44',
  wall: '#262b44',
  self: '#9e2835',
  other: '#feae34',
};

const ZONE_COLORS: Record<ZoneKind, string> = {
  office: 'rgba(158, 40, 53, 0.10)',
  room: 'rgba(254, 174, 52, 0.22)',
  desk: 'rgba(38, 43, 68, 0.10)',
};

const EYE_OFFSET: Record<Direction, { x: number; y: number }> = {
  up: { x: 0.5, y: 0.2 },
  down: { x: 0.5, y: 0.8 },
  left: { x: 0.2, y: 0.5 },
  right: { x: 0.8, y: 0.5 },
};

export function drawWorld(
  ctx: CanvasRenderingContext2D,
  world: WorldInfo,
  players: PlayerState[],
  selfId: string,
): void {
  const width = world.width * TILE_SIZE;
  const height = world.height * TILE_SIZE;

  ctx.fillStyle = COLORS.floor;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = COLORS.grid;
  ctx.lineWidth = 1;

  for (let x = 0; x <= world.width; x++) {
    ctx.beginPath();
    ctx.moveTo(x * TILE_SIZE + 0.5, 0);
    ctx.lineTo(x * TILE_SIZE + 0.5, height);
    ctx.stroke();
  }

  for (let y = 0; y <= world.height; y++) {
    ctx.beginPath();
    ctx.moveTo(0, y * TILE_SIZE + 0.5);
    ctx.lineTo(width, y * TILE_SIZE + 0.5);
    ctx.stroke();
  }

  ctx.fillStyle = COLORS.wall;
  world.tiles.forEach((tile, index) => {
    if (tile !== 'wall') return;
    const x = index % world.width;
    const y = Math.floor(index / world.width);
    ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
  });

  for (const zone of world.zones) {
    ctx.fillStyle = ZONE_COLORS[zone.kind];
    ctx.fillRect(
      zone.x * TILE_SIZE,
      zone.y * TILE_SIZE,
      zone.width * TILE_SIZE,
      zone.height * TILE_SIZE,
    );
    ctx.fillStyle = COLORS.outline;
    ctx.font = '6px "Press Start 2P"';
    ctx.textAlign = 'left';
    ctx.fillText(zone.name, zone.x * TILE_SIZE + 3, zone.y * TILE_SIZE + 9);
  }

  const ordered = [...players].sort((a, b) => Number(a.id === selfId) - Number(b.id === selfId));

  for (const player of ordered) {
    const px = player.x * TILE_SIZE;
    const py = player.y * TILE_SIZE;

    ctx.fillStyle = player.id === selfId ? COLORS.self : COLORS.other;
    ctx.fillRect(px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 4);
    ctx.strokeStyle = COLORS.outline;
    ctx.lineWidth = 2;
    ctx.strokeRect(px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 4);

    const eye = EYE_OFFSET[player.facing];
    ctx.fillStyle = COLORS.outline;
    ctx.fillRect(px + eye.x * TILE_SIZE - 2, py + eye.y * TILE_SIZE - 2, 4, 4);

    ctx.font = '8px "Press Start 2P"';
    ctx.textAlign = 'center';
    ctx.fillText(player.name, px + TILE_SIZE / 2, py - 4);
  }
}
