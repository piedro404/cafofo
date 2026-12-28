import { createServer } from 'node:http';
import { env } from '@/config/env';
import { logger } from '@/config/logger';
import { attachRealtime } from '@/realtime/gateway';
import { Room } from '@/realtime/room';
import { loadMap } from '@/modules/map/map.loader';
import type { GameMap } from '@/modules/map/map';

let map: GameMap;
try {
  map = loadMap(env.MAP_FILE);
} catch (error) {
  logger.fatal(error instanceof Error ? error.message : error);
  process.exit(1);
}

const server = createServer((req, res) => {
  if (req.url === '/health') {
    res
      .writeHead(200, { 'Content-Type': 'application/json' })
      .end(JSON.stringify({ status: 'ok' }));
    return;
  }
  res.writeHead(404).end();
});

const room = new Room(map);

attachRealtime(server, room);

server.listen(env.PORT, () => {
  logger.info(
    { port: env.PORT, map: env.MAP_FILE, size: `${map.width}x${map.height}` },
    'cafofo-server is alive',
  );
});
