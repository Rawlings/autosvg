// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, P, type PoseSpec, pop, rattle } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'power-pylon-cable': 'energy',
  'jerrycan-nozzle': 'energy',
  'lpg-sphere': 'energy',
  'flare-chimney': 'energy',
}

export const recipes: Record<string, Recipe> = {
  'power-pylon-cable': () => [
    path('M6 21.5L10.5 2.5L13.5 2.5L18 21.5'),
    path('M5 7L19 7'),
    path('M6.5 11.5L17.5 11.5'),
    path('M8.4 11.5L17.05 17.5M15.6 11.5L6.95 17.5'),
    path('M5 7C5 8.5 4.2 9.5 3 10M19 7C19 8.5 19.8 9.5 21 10'),
  ],
  'jerrycan-nozzle': (p) => [
    poly(
      [
        [3.5, 21.5],
        [3.5, 9],
        [7, 5.5],
        [15.5, 5.5],
        [15.5, 21.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [7.5, 5.5],
        [7.5, 2.5],
        [12, 2.5],
        [12, 5.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M6.5 11L12.5 18'),
    path('M12.5 11L6.5 18'),
    path('M15.5 8L17.5 8C19.5 8 20.5 9.5 20.5 11.5L20.5 15'),
  ],
  'lpg-sphere': (p) => [
    round(12, 10, 7.5, p),
    path('M4.5 10C6.5 11.5 9 12 12 12S17.5 11.5 19.5 10'),
    path('M6.5 15L5 21.5'),
    path('M17.5 15L19 21.5'),
    path('M12 17.5L12 21.5'),
    path('M2.5 21.5L21.5 21.5'),
  ],
  'flare-chimney': () => [
    path('M9.5 21.5L10.5 13L13.5 13L14.5 21.5'),
    path(
      'M12 10.5C9.5 10.5 8 9 8 7C8 5.8 8.5 5 9.2 4.4C9.4 5.4 10 6 10.8 6C10.5 4.2 11.2 3 12.5 3.5C12.7 5.3 16 6 16 7.5C16 9.3 14.5 10.5 12 10.5Z',
    ),
    path('M6 21.5L18 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'power-pylon-cable': P(5, ['flicker'], flicker(4, [12, 8.5])),
  'jerrycan-nozzle': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'lpg-sphere': P(6, ['pop'], pop([0, 1], [12, 10], 0.06)),
  'flare-chimney': P(3, ['flicker'], flicker(1, [12, 10.5])),
}
