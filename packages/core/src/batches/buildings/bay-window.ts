// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, on, P, type PoseSpec, pop, press, pulse, wave } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'bay-window': 'buildings',
  balcony: 'buildings',
  veranda: 'buildings',
  chimney: 'buildings',
  finial: 'buildings',
  pediment: 'buildings',
  frieze: 'buildings',
  latticework: 'buildings',
  'shoji-screen': 'buildings',
}

export const recipes: Record<string, Recipe> = {
  'bay-window': (p) => [
    poly(
      [
        [2.5, 6.5],
        [7.5, 4],
        [16.5, 4],
        [21.5, 6.5],
        [21.5, 17.5],
        [16.5, 20],
        [7.5, 20],
        [2.5, 17.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M7.5 4v16M16.5 4v16'),
    path('M7.5 10L16.5 10'),
    path('M12 10L12 20'),
  ],
  balcony: () => [
    path('M8 13L8 7C8 2.3 16 2.3 16 7L16 13'),
    path('M3 13L21 13'),
    path('M3 20L21 20'),
    path('M5 13L5 20M8.5 13L8.5 20M12 13L12 20M15.5 13L15.5 20M19 13L19 20'),
    path('M12 3.47L12 13'),
  ],
  veranda: (p) => [
    poly(
      [
        [2.5, 9.5],
        [6.5, 4],
        [17.5, 4],
        [21.5, 9.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M4.5 9.5L4.5 20.5M19.5 9.5L19.5 20.5M9.5 9.5L9.5 20.5M14.5 9.5L14.5 20.5'),
    path('M4.5 15.5L9.5 15.5'),
    path('M14.5 15.5L19.5 15.5'),
    path('M2.5 20.5L21.5 20.5'),
  ],
  chimney: (p) => [
    rect(6.5, 9, 11, 3, R(0.5, p, 1.5)),
    path('M8 12L8 19.54M16 12L16 16.7'),
    path('M8 15L16 15'),
    path('M10 6C8.5 4.5 11.5 4 10 2.5M14 6C12.5 4.5 15.5 4 14 2.5'),
    path('M2.5 21.5L21.5 14.85'),
  ],
  finial: (p) => [
    path('M12 2.5C12.5 4 13.5 5.5 13.5 7L10.5 7C10.5 5.5 11.5 4 12 2.5Z'),
    round(12, 10.5, 3.5, p),
    path('M8 14.5L16 14.5'),
    path('M10.5 14.5L10.5 18.11M13.5 14.5L13.5 18.11'),
    path('M7 21.5C7 19.2 9 18 12 18S17 19.2 17 21.5Z'),
  ],
  pediment: (p) => [
    poly(
      [
        [2.5, 11.5],
        [12, 4],
        [21.5, 11.5],
      ],
      [1, 1, 1],
      p,
    ),
    round(12, 9, 1, p),
    rect(3.5, 11.5, 17, 3, 0),
    path('M6 14.5L6 20.5M10 14.5L10 20.5M14 14.5L14 20.5M18 14.5L18 20.5'),
    path('M3 20.5L21 20.5'),
  ],
  frieze: () => [
    path('M2.5 4.5L21.5 4.5'),
    path('M3 15.5L11.5 15.5L11.5 8.5L6 8.5L6 12.5L8.5 12.5'),
    path('M11.5 15.5L20 15.5L20 8.5L14.5 8.5L14.5 12.5L17 12.5'),
    path('M2.5 19.5L21.5 19.5'),
  ],
  latticework: () => [
    rect(3, 3, 18, 18, 0),
    path('M3 9l6-6M3 15L15 3M3 21L21 3M9 21L21 9M15 21l6-6'),
    path('M15 3l6 6M9 3l12 12M3 3l18 18M3 9l12 12M3 15l6 6'),
  ],
  'shoji-screen': (p) => [
    rect(3.5, 2.5, 17, 17.5, R(1, p, 8.5)),
    path('M12 2.5L12 20'),
    path('M3.5 7.5L20.5 7.5M3.5 12.5L20.5 12.5'),
    path('M7.75 2.5L7.75 12.5M16.25 2.5L16.25 12.5'),
    path('M6 20L6 21.5M18 20L18 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'bay-window': P(4, ['glint'], pop([2, 3], [12, 15], 0.08)),
  balcony: P(5, ['welcome'], pop(0, [12, 13], 0.1)),
  veranda: P(5, ['breeze'], lift(0, [12, 9.5], 1)),
  chimney: P(5, ['smoke'], lift(3, [12, 6], 1.2)),
  finial: P(5, ['glint'], pop(1, [12, 10.5], 0.12)),
  pediment: P(5, ['crown'], lift([0, 1], [12, 11.5], 1)),
  frieze: P(4, ['run'], press([1, 2], [11.5, 8.5], 1)),
  latticework: P(3, ['shimmer'], pop([1, 2], [12, 12], 0.04)),
  'shoji-screen': P(
    5,
    ['slide'],
    on(1, [12, 11.25], wave(1, { n: 2, x: 1.5 })),
    on(3, [12, 7.5], pulse(1, { t: 0.3, w: 0.6, x: 1 })),
  ),
}
