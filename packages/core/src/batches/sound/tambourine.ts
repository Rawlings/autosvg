// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { path, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  tambourine: 'sound',
  bagpipes: 'sound',
}

export const recipes: Record<string, Recipe> = {
  tambourine: (p) => [
    path('M2.5 8.5C2.5 6 6.8 4 12 4S21.5 6 21.5 8.5S17.2 13 12 13S2.5 11 2.5 8.5Z'),
    path('M2.5 8.5L2.5 16C2.5 18.5 6.8 20.5 12 20.5S21.5 18.5 21.5 16L21.5 8.5'),
    round(6.5, 16, 1.5, p),
    round(12, 17, 1.5, p),
    round(17.5, 16, 1.5, p),
  ],
  bagpipes: (p) => [
    path(
      'M5 14.5C5 11.5 8 9.5 11 10C13 10.3 14 11.5 16 11.5C19 11.5 20.5 13.5 19.5 16C18.3 19 15 19.5 12 19.5C8 19.5 5 17.5 5 14.5Z',
    ),
    path('M8.4 10.18L5.2 4M3.7 4.8L6.7 3.2'),
    path('M13.55 10.89L13 3.2M11.5 3.3L14.5 3.1'),
    path('M18.27 12L21 7'),
    poly(
      [
        [8, 18.8],
        [10.5, 19.3],
        [9.5, 21.5],
        [6, 20.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  tambourine: P(5, ['rattle'], swing(ALL, [12, 12.25], 8)),
  bagpipes: P(5, ['pop'], pop(0, [12.4, 14.71], 0.1)),
}
