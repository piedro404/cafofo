import type { Direction } from '@cafofo/protocol';
import { useGameStore } from '@/store/game-store';
import { useEffect } from 'react';
import { MovementController } from './movement-controller';
import { connection } from '@/net/connection';

const KEY_TO_DIRECTION: Record<string, Direction> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  w: 'up',
  s: 'down',
  a: 'left',
  d: 'right',
};

export function useMovementInput(): void {
  useEffect(() => {
    const { selfId, players } = useGameStore.getState();
    const me = selfId ? players[selfId] : undefined;
    const controller = new MovementController(me?.facing ?? 'down');

    const sendAll = (actions: ReturnType<MovementController['tick']>) => {
      for (const action of actions) {
        connection.send(action);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement) return;
      const direction =
        KEY_TO_DIRECTION[event.key.length === 1 ? event.key.toLowerCase() : event.key];
      if (!direction) return;

      event.preventDefault();
      sendAll(controller.press(direction, performance.now()));
    };

    const onKeyUp = (event: KeyboardEvent) => {
      const direction =
        KEY_TO_DIRECTION[event.key.length === 1 ? event.key.toLowerCase() : event.key];
      if (direction) {
        controller.release(direction);
      }
    };

    const onBlur = () => {
      controller.releaseAll();
    };

    let frame = requestAnimationFrame(function loop() {
      sendAll(controller.tick(performance.now()));
      frame = requestAnimationFrame(loop);
    });

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, []);
}
