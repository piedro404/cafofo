import { useGameStore } from '@/store/game-store';
import { useEffect, useRef } from 'react';
import type { JSX } from 'react/jsx-runtime';
import { useMovementInput } from './use-movement-input';
import { drawWorld, TILE_SIZE } from './draw-world';

export function World(): JSX.Element | null {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const world = useGameStore((state) => state.world);

  useMovementInput();

  useEffect(() => {
    const context = canvasRef.current?.getContext('2d');
    if (!context || !world) return;

    let frame = requestAnimationFrame(function loop() {
      const { players, selfId } = useGameStore.getState();

      if (selfId) {
        drawWorld(context, world, Object.values(players), selfId);
      }

      frame = requestAnimationFrame(loop);
    });

    return () => cancelAnimationFrame(frame);
  }, [world]);

  if (!world) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      width={world.width * TILE_SIZE}
      height={world.height * TILE_SIZE}
      className="border-outline border-4"
    />
  );
}
