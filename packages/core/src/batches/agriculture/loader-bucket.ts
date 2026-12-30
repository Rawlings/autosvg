// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'loader-bucket': 'agriculture',
  'grain-auger': 'agriculture',
  'grain-bin': 'agriculture',
  'hopper-bin': 'agriculture',
  farmhouse: 'agriculture',
  'irrigation-pivot': 'agriculture',
  'drip-line': 'agriculture',
}

export const recipes: Record<string, Recipe> = {
  'loader-bucket': (p) => [
    pline(
      [
        [2.5, 15.5],
        [6, 3.5],
        [15, 7],
      ],
      [0, 1.5, 0],
      p,
    ),
    path('M15 7c8.5 2 8.5 14-3.5 13.5H10z'),
    path('M12.62 13.5L8.5 13.5L11.5 17'),
    path('M11.5 17L7 18L10 20.5'),
  ],
  'grain-auger': (p) => [
    poly(
      [
        [4.5, 15],
        [16.5, 3],
        [19.5, 6],
        [7.5, 18],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7 12.5L11.5 14M10 9.5L14.5 11M13 6.5L17.5 8'),
    poly(
      [
        [2.5, 16.5],
        [7, 16.5],
        [6, 21],
        [3.5, 21],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [18, 4.5],
        [21.5, 4.5],
        [21.5, 8.5],
      ],
      [0, 1, 0],
      p,
    ),
    path('M21.5 11.5L21.51 11.5ZM20.5 14.5L20.51 14.5ZM21.5 17.5L21.51 17.5Z'),
    path('M13.5 12L16 20.5'),
  ],
  'grain-bin': (p) => [
    path('M3 9.5L12 3L21 9.5'),
    pline(
      [
        [5, 8],
        [5, 21],
        [19, 21],
        [19, 8],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M5 12.5C8 14 16 14 19 12.5'),
    path('M5 16.5C8 18 16 18 19 16.5'),
  ],
  'hopper-bin': () => [
    path('M5 8l7-5 7 5v7l-5 4h-4l-5-4z'),
    path('M5 8L19 8'),
    path('M5 15L19 15'),
    path('M6.1 15.88L4 21'),
    path('M17.9 15.88L20 21'),
  ],
  farmhouse: (p) => [
    path('M2.5 10L12 3L21.5 10'),
    path('M5 8.28L5 21L19 21L19 8.28'),
    path('M2.5 14L21.5 14'),
    rect(10, 17, 4, 4, R(0.5, p, 2)),
    round(12, 9.5, 1.5, p),
  ],
  'irrigation-pivot': () => [
    path('M2.5 4.5h19M2.5 9h19M2.5 9L5 4.5 7.5 9 10 4.5 12 9l2-4.5L16.5 9 19 4.5 21.5 9'),
    path('M4.5 17L7 9l2.5 8M14.5 17L17 9l2.5 8'),
    path(
      'M2.75 18.75a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0-3.5 0zM7.75 18.75a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0-3.5 0zM12.75 18.75a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0-3.5 0zM17.75 18.75a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0-3.5 0z',
    ),
    path('M12 12v1.5M12 16v1.5'),
  ],
  'drip-line': (p) => [
    rect(2.5, 4.5, 19, 3.5, R(1.5, p, 1.75)),
    path('M7 10.5C8.2 12 9 13.1 9 14.1A2 2 0 0 1 5 14.1C5 13.1 5.8 12 7 10.5Z'),
    path('M17 10.5C18.2 12 19 13.1 19 14.1A2 2 0 0 1 15 14.1C15 13.1 15.8 12 17 10.5Z'),
    path('M12 13.5C13.2 15 14 16.1 14 17.1A2 2 0 0 1 10 17.1C10 16.1 10.8 15 12 13.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'loader-bucket': P(4, ['swing'], swing(ALL, [6, 3.5], 8)),
  'grain-auger': P(6, ['rattle'], rattle(ALL, [12.07, 21], 0.8)),
  'grain-bin': P(4, ['pop'], pop(ALL, [12, 21], 0.08)),
  'hopper-bin': P(5, ['rattle'], rattle(ALL, [12, 21], 0.8)),
  farmhouse: P(5, ['pop'], pop(ALL, [12, 21], 0.08)),
  'irrigation-pivot': P(4, ['stagger'], ...stagger([3], { x: 0, y: 1 })),
  'drip-line': P(4, ['stagger'], ...stagger([1, 2, 3], { x: 0, y: 1.5 })),
}
