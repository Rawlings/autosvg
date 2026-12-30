// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'reef-knot': 'industry',
  'figure-eight-knot': 'industry',
  'monkey-fist': 'industry',
  winch: 'industry',
  capstan: 'industry',
  windlass: 'industry',
  mainsail: 'industry',
  'jib-sail': 'industry',
  spinnaker: 'industry',
}

export const recipes: Record<string, Recipe> = {
  'reef-knot': () => [
    path('M2.5 6.5L12 6.5C17.3 6.5 17.3 14.5 12 14.5L2.5 14.5'),
    path('M21.5 9.5L12 9.5C6.7 9.5 6.7 17.5 12 17.5L21.5 17.5'),
  ],
  'figure-eight-knot': () => [
    path(
      'M12 12C9 10.5 7.5 9 7.5 6.5S9.5 2.5 12 2.5S16.5 4 16.5 6.5S15 10.5 12 12S7.5 15 7.5 17.5S9.5 21.5 12 21.5S16.5 20 16.5 17.5S15 13.5 12 12Z',
    ),
    path('M16.5 6.5C17 4.5 18.5 3.5 21 3.5'),
    path('M7.5 17.5C7 19.5 5.5 20.5 3 20.5'),
  ],
  'monkey-fist': (p) => [
    round(14, 10, 7.5, p),
    path('M7 7.5L14 7.5M7 12.5L14 12.5'),
    path('M14 10L21.5 10M14 2.5L14 10Z'),
    path('M17.5 10L17.5 16.6'),
    path('M9 15.5C8 18.5 6 20.5 3 21'),
  ],
  winch: (p) => [
    path(
      'M5 21.5C6.5 20.5 7 19 7 17L7 11C7 9.5 6.5 8.5 5.5 7.5L14.5 7.5C13.5 8.5 13 9.5 13 11L13 17C13 19 13.5 20.5 15 21.5Z',
    ),
    pline(
      [
        [10, 7.5],
        [10, 4],
        [16, 4],
      ],
      [0, 0.8, 0],
      p,
    ),
    round(17.5, 4, 1.5, p),
    path('M7 12L13 12'),
    path('M7 16L13 16'),
  ],
  capstan: (p) => [
    rect(6.5, 6.5, 11, 4, R(1, p, 2)),
    path('M8.5 10.5C9.5 14 8.5 17.5 7 20.5L17 20.5C15.5 17.5 14.5 14 15.5 10.5'),
    path('M6.5 8.5L2.5 8.5'),
    path('M17.5 8.5L21.5 8.5'),
    pline(
      [
        [9, 6.5],
        [9, 4],
        [15, 4],
        [15, 6.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  windlass: (p) => [
    path('M3.5 20.5L3.5 4'),
    path('M17 20.5L17 4'),
    rect(3.5, 6.5, 13.5, 5.5, R(0.5, p, 2.75)),
    pline(
      [
        [17, 9],
        [20.5, 9],
        [20.5, 14.5],
      ],
      [0, 0.8, 0],
      p,
    ),
    path('M10 12L10 16.5'),
    path('M7.5 16.5L12.5 16.5L12 20.5L8 20.5Z'),
  ],
  mainsail: () => [
    path('M5 3L5 21.5'),
    path('M5 3C12 6 17 11.5 18 18L5 18'),
    path('M5 18L19.5 18'),
    path('M5 9.2L13.75 9.2'),
    path('M5 13.35L16.5 13.35'),
  ],
  'jib-sail': () => [
    path('M15.5 2.5C9 7 5 12 3 18L17.5 19.5C15 14 14.5 8.5 15.5 2.5Z'),
    path('M17.5 19.5C18 21 19.5 21.5 21.5 21'),
    path('M9 11.5L15.36 12.44'),
  ],
  spinnaker: () => [
    path('M9 3L9 17.5'),
    path('M9 3C16 3 21.5 7.5 20.5 15.5C17 13.5 13 13.5 9 15.5'),
    path('M9 3L3.5 14.5L9 14.5'),
    path('M2.5 17.5L19.5 17.5L16.5 21.5L5.5 21.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'reef-knot': P(2, ['tighten'], rattle(ALL, [12, 12], 0.8)),
  'figure-eight-knot': P(3, ['tighten'], pop(ALL, [12, 12], 0.08)),
  'monkey-fist': P(5, ['swing'], swing(ALL, [3, 21], 8)),
  winch: P(5, ['wind'], swing([1, 2], [10, 7.5], 10)),
  capstan: P(5, ['turn'], rattle([0, 2, 3], [12, 8.5], 0.8)),
  windlass: P(6, ['wind'], lift([4, 5], [10, 12], 1)),
  mainsail: P(5, ['billow'], pop(1, [5, 11], 0.08)),
  'jib-sail': P(3, ['billow'], pop(0, [10.25, 11], 0.08)),
  spinnaker: P(4, ['billow'], pop(1, [9, 9], 0.08)),
}
