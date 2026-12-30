// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pulse, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  hatchet: 'tools',
  'honing-stone': 'tools',
  'dust-extractor': 'tools',
}

export const recipes: Record<string, Recipe> = {
  hatchet: (p) => [
    path('M13.5 5L11 5C9 5 7 4 5 3C3 6.5 3 11 5 14.5C7 12.5 9 11.5 11 11.5L13.5 11.5Z'),
    rect(13.5, 3, 4, 18.5, R(1.5, p, 2)),
    rect(17.5, 5, 3.5, 6, R(0.5, p, 1.75)),
  ],
  'honing-stone': (p) => [
    rect(2.5, 14, 19, 5.5, R(1, p, 2.75)),
    path('M2.5 16.5L21.5 16.5'),
    path('M3.21 11.91C4.85 8.36 8.58 6.84 12.93 5.68L13.84 9.06Z'),
    poly(
      [
        [12.93, 5.68],
        [20.66, 3.61],
        [21.56, 6.99],
        [13.84, 9.06],
      ],
      [1.75, 1.75, 1.75, 1.75],
      p,
    ),
  ],
  'dust-extractor': (p) => [
    rect(3, 8.5, 11, 10, R(2.5, p, 5)),
    path('M3 12L14 12'),
    round(5.5, 19.5, 1.5, p),
    round(11.5, 19.5, 1.5, p),
    path('M8.5 8.5C8.5 1 19.5 1 18.5 11.5L18.5 17.5'),
    poly(
      [
        [16.5, 17.5],
        [20.5, 17.5],
        [21, 21],
        [16, 21],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  hatchet: P(3, ['swing'], swing(ALL, [12.25, 21.5], 8)),
  'honing-stone': P(
    4,
    ['slide'],
    on([2, 3], [12.19, 7.96], pulse(1, { t: 0, w: 0.6, x: -1.2 }), pulse(1, { t: 0.5, w: 0.5, x: 0.8 })),
  ),
  'dust-extractor': P(6, ['rattle'], rattle(ALL, [11.96, 21], 0.8)),
}
