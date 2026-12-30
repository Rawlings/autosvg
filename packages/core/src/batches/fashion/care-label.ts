// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, on, P, type PoseSpec, pop, press, rattle, swing, wave } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'care-label': 'fashion',
  'hang-tag': 'fashion',
  'cotton-boll': 'fashion',
  'wool-bale': 'fashion',
  'silk-cocoon': 'fashion',
  'flax-bundle': 'fashion',
  'hide-pelt': 'fashion',
  awl: 'fashion',
}

export const recipes: Record<string, Recipe> = {
  'care-label': (p) => [
    rect(5.5, 4.5, 13, 17, R(1.5, p, 6.5)),
    path('M9 2.5L9 4.5'),
    path('M15 2.5L15 4.5'),
    path('M8 11L9.5 17L14.5 17L16 11'),
    path('M8 11C9.3 9.8 10.7 9.8 12 11S14.7 12.2 16 11'),
  ],
  'hang-tag': (p) => [
    poly(
      [
        [12, 7],
        [18, 11.5],
        [18, 21.5],
        [6, 21.5],
        [6, 11.5],
      ],
      [2, 2, 2, 2, 2],
      p,
    ),
    round(12, 12, 1.5, p),
    path('M12 10.5C12 6 10.5 2.5 8 3S5.5 6 7 7.5'),
    path('M9 17.5L15 17.5'),
  ],
  'cotton-boll': () => [
    path(
      'M12 3C14.3 3 15.8 4.2 16 6C18.5 6 20 7.8 20 10S18.3 14 16 14C15.5 15.5 14 16 12 16S8.5 15.5 8 14C5.7 14 4 12.2 4 10S5.5 6 8 6C8.2 4.2 9.7 3 12 3Z',
    ),
    path('M12 8v5'),
    path('M7 17C9.5 17 11 17.5 12 19C13 17.5 14.5 17 17 17'),
    path('M12 16L12 21.5'),
  ],
  'wool-bale': () => [
    path('M4 8.5C3 6 5 4.5 7 5C7.5 2.5 11 2 12 4C13 2 16.5 2.5 17 5C19 4.5 21 6 20 8.5L20 21L4 21Z'),
    path('M4 12.5L20 12.5'),
    path('M4 16.5L20 16.5'),
  ],
  'silk-cocoon': () => [
    path('M3 14C3 10 6.5 7.5 11 7.5S18.5 10 18.5 14S15.5 20.5 11 20.5S3 18 3 14Z'),
    path('M9 7.7C6.5 11.5 6.5 16.5 9 20.3'),
    path('M13.55 7.8C11.5 11.5 11.5 16.5 14 20'),
    path('M17.5 10.5C19.5 7.5 17.5 5.5 19.5 4S21.5 5 21 6'),
  ],
  'flax-bundle': (p) => [
    path('M7 21.5L12 14L6.5 8M12 21.5L12 7.5M17 21.5L12 14L17.5 8'),
    rect(8.5, 12.5, 7, 3, R(1.5, p, 1.5)),
    path('M4.5 4C6.7 4.8 7.5 6.5 6.5 8C4.5 7.5 3.5 6 4.5 4Z'),
    path('M12 3C13.5 4.5 13.5 6.5 12 7.5C10.5 6.5 10.5 4.5 12 3Z'),
    path('M19.5 4C17.3 4.8 16.5 6.5 17.5 8C19.5 7.5 20.5 6 19.5 4Z'),
  ],
  'hide-pelt': () => [
    path(
      'M10 3L14 3C14 5 15.5 6 17 5.5S20.5 5 20.5 7S18.5 8.5 18 10.5S18 13.5 18.5 15S20.5 16.5 20.5 18.5S18 21 16.5 20S14.5 20 14 21.5L10 21.5C9.5 20 9 19 7.5 20S3.5 20.5 3.5 18.5S5 16.5 5.5 15S6.5 12.5 6 10.5S3.5 9 3.5 7S6 5 7 5.5S10 5 10 3Z',
    ),
  ],
  awl: (p) => [
    path(
      'M19.07 4.93C21.19 7.05 20.13 9.53 18.01 10.23L14.47 12.35L11.65 9.53L13.77 5.99C14.47 3.87 16.95 2.81 19.07 4.93Z',
    ),
    poly(
      [
        [12, 9.88],
        [14.12, 12],
        [12, 14.12],
        [9.88, 12],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M10.94 13.06L4.22 19.78'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'care-label': P(5, ['dangle'], swing(ALL, [12, 2.5], 8)),
  'hang-tag': P(4, ['dangle'], swing(ALL, [12, 10.5], 12)),
  'cotton-boll': P(4, ['sway'], swing([0, 1], [12, 16], 5)),
  'wool-bale': P(3, ['settle'], press(0, [12, 21], 0.8), rattle([1, 2], [12, 14.5], 0.8)),
  'silk-cocoon': P(4, ['spin'], swing([0, 1, 2], [10.75, 14], 8), on(3, [17.5, 10.5], wave(1, { n: 2, r: 7 }))),
  'flax-bundle': P(5, ['sway'], swing([0, 2, 3, 4], [12, 14], 6)),
  'hide-pelt': P(1, ['stretch'], pop(ALL, [12, 12.25], 0.06)),
  awl: P(3, ['pierce'], rattle(ALL, [12.22, 11.78], 1.4), swing(ALL, [20.23, 3.77], 6)),
}
