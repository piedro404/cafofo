import { describe, expect, it } from 'vitest';
import { rectsOverlap } from './zone.rules';

describe('rectsOverlap', () => {
  const a = { x: 0, y: 0, width: 3, height: 3 };

  it('detects rectangles that share tiles', () => {
    expect(rectsOverlap(a, { x: 2, y: 2, width: 3, height: 3 })).toBe(true);
  });

  it('detects a rectangle fully inside another', () => {
    expect(rectsOverlap(a, { x: 1, y: 1, width: 1, height: 1 })).toBe(true);
  });

  it('rectangles side by side do not overlap', () => {
    expect(rectsOverlap(a, { x: 3, y: 0, width: 3, height: 3 })).toBe(false);
  });

  it('rectangles one above the other do not overlap', () => {
    expect(rectsOverlap(a, { x: 0, y: 3, width: 3, height: 3 })).toBe(false);
  });

  it('far apart rectangles do not overlap', () => {
    expect(rectsOverlap(a, { x: 10, y: 10, width: 2, height: 2 })).toBe(false);
  });

  it('the order of the arguments does not matter', () => {
    const b = { x: 2, y: 2, width: 3, height: 3 };
    expect(rectsOverlap(a, b)).toBe(rectsOverlap(b, a));
  });
});
