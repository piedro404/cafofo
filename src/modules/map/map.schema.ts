import { z } from 'zod';

export const ZoneSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  kind: z.enum(['office', 'room', 'desk']),
  x: z.number().int().min(0),
  y: z.number().int().min(0),
  width: z.number().int().min(1),
  height: z.number().int().min(1),
});

export const MapFileSchema = z.object({
  tiles: z.array(z.string()).min(1),
  zones: z.array(ZoneSchema).default([]),
});

export type MapFile = z.infer<typeof MapFileSchema>;
