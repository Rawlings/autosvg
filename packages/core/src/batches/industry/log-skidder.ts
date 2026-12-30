// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'log-skidder': 'industry',
  'cant-hook': 'industry',
  pickaroon: 'industry',
  peavey: 'industry',
}

export const recipes: Record<string, Recipe> = {
  'log-skidder': (p) => [
    path('M11.5 12L11.5 5.5A1 1 0 0 1 12.5 4.5L16.5 4.5A1 1 0 0 1 17.5 5.3L18.3 9.5L21 9.5L21 14'),
    round(12.5, 16.5, 3.5, p),
    round(19, 17.5, 2.5, p),
    poly(
      [
        [2.04, 17.04],
        [6.95, 13.6],
        [8.96, 16.46],
        [4.05, 19.9],
      ],
      [1.7, 1.7, 1.7, 1.7],
      p,
    ),
    path('M6.42 14.27L11.5 8'),
  ],
  'cant-hook': (p) => [
    poly(
      [
        [2.91, 10.64],
        [19.68, 1.72],
        [21.09, 4.36],
        [4.32, 13.28],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    round(12, 16, 5.5, p),
    path('M3.8 12.46L3.8 16L6.5 16'),
    path('M16 7C20.5 10 21.5 16.5 16.34 19.38'),
  ],
  pickaroon: () => [path('M4 21C7 17.5 10.5 12 13 7'), path('M8 3.5C13.5 3.5 18 6 20.5 10.5C17 8.5 14.5 8 12 8.5Z')],
  peavey: (p) => [
    poly(
      [
        [18.23, 2.33],
        [21.13, 3.11],
        [17.77, 15.67],
        [14.87, 14.89],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M14.9 15L17.8 15.8L15 21Z'),
    round(9, 16, 5, p),
    path('M17.15 10.15C13.5 7 6 8 4 15.5'),
    dot(17.5, 10.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'log-skidder': P(5, ['rattle'], rattle(ALL, [12.1, 20], 0.8)),
  'cant-hook': P(4, ['swing'], swing(3, [16, 7], -14)),
  pickaroon: P(2, ['swing'], swing(ALL, [4, 21], 12)),
  peavey: P(5, ['swing'], swing(3, [17.5, 10.5], -14)),
}
