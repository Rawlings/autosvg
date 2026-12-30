// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'ship-anchor-chain': 'industry',
  'mooring-bollard': 'industry',
  'dock-cleat': 'industry',
}

export const recipes: Record<string, Recipe> = {
  'ship-anchor-chain': (p) => [
    poly(
      [
        [2.64, 16.41],
        [10.41, 8.64],
        [15.36, 13.59],
        [7.59, 21.36],
      ],
      [3.5, 3.5, 3.5, 3.5],
      p,
    ),
    poly(
      [
        [8.64, 10.41],
        [16.41, 2.64],
        [21.36, 7.59],
        [13.59, 15.36],
      ],
      [3.5, 3.5, 3.5, 3.5],
      p,
    ),
    path('M6.53 12.52L11.47 17.48'),
    path('M12.52 6.53L17.48 11.47'),
  ],
  'mooring-bollard': () => [
    path('M7 20.5L8 10C5 9 5.5 3.5 11 3.5S17 9 14 10L15 20.5Z'),
    path('M3.5 20.5L18.5 20.5'),
    path('M7.8 13L14.2 13'),
    path('M14.3 13.5C17.3 13.5 18.8 15 20.3 17.5'),
  ],
  'dock-cleat': () => [
    path(
      'M2.5 7C4.5 7 5.5 7.5 7.5 7.5L16.5 7.5C18.5 7.5 19.5 7 21.5 7C21.5 10 19 11.5 16.5 11.5L17.5 17L6.5 17L7.5 11.5C5 11.5 2.5 10 2.5 7Z',
    ),
    path('M3.5 17L20.5 17'),
    dot(10, 14.5),
    dot(14, 14.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'ship-anchor-chain': P(4, ['clank'], rattle(ALL, [12, 12], 0.8)),
  'mooring-bollard': P(4, ['tug'], swing(3, [14.3, 13.5], 6)),
  'dock-cleat': P(4, ['press'], press(ALL, [12, 17], 0.8)),
}
