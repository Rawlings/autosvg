// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { P, type PoseSpec, pop, stagger, swing } from '../../poses/dsl.ts'
import { dot, path, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'picture-in-screen': 'photo',
  'streaming-stick': 'photo',
  'retro-tv': 'photo',
}

export const recipes: Record<string, Recipe> = {
  'picture-in-screen': (p) => [
    rect(2.5, 3.5, 19, 14, R(2.5, p, 7)),
    rect(11.5, 10, 7, 5, R(1, p, 2.5)),
    path('M8 21L16 21'),
  ],
  'streaming-stick': (p) => [
    rect(8.5, 13, 13, 8, R(4, p, 4)),
    rect(2.5, 15, 6, 4, R(0.5, p, 2)),
    dot(17.5, 17),
    path('M12 9.5C13.6 8 16.4 8 18 9.5'),
    path('M9.5 6C12.7 3 17.3 3 20.5 6'),
  ],
  'retro-tv': (p) => [
    rect(2.5, 7.5, 19, 12.5, R(3, p, 6.25)),
    rect(5.5, 10.5, 10, 6.5, R(2, p, 3.25)),
    dot(18.5, 11.5),
    dot(18.5, 15),
    path('M7.5 2.5L12 7.5L16.5 2.5'),
    path('M6 20L6 21.5M18 20L18 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'picture-in-screen': P(3, ['pop'], pop(1, [18.5, 15], 0.15)),
  'streaming-stick': P(5, ['flicker'], ...stagger([3, 4], { x: 0, y: -1 })),
  'retro-tv': P(6, ['swing'], swing(4, [12, 7.5], 8)),
}
