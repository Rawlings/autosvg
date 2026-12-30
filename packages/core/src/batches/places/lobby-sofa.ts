// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'lobby-sofa': 'places',
  'swimming-pool': 'places',
  'hot-tub': 'places',
  'sauna-bucket': 'places',
  'spa-bed': 'places',
  'gym-bench': 'places',
  'conference-table': 'places',
  'rooftop-terrace': 'places',
  'hostel-locker': 'places',
}

export const recipes: Record<string, Recipe> = {
  'lobby-sofa': (p) => [
    path('M4.5 12L4.5 9.5C4.5 8.7 5.2 8 6 8L12 8C12.8 8 13.5 8.7 13.5 9.5L13.5 12'),
    path('M2.5 12L5 12L5 14.5L13 14.5L13 12L15.5 12L15.5 18L2.5 18Z'),
    path('M4 18L4 20.5'),
    path('M14 18L14 20.5'),
    poly(
      [
        [17.5, 14.5],
        [21.5, 14.5],
        [21, 20.5],
        [18, 20.5],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    path('M19.5 14.5C19.5 10.5 19 8.5 17 6.5'),
    path('M19.29 11.03C19.5 8 20 6 21.5 4'),
  ],
  'swimming-pool': () => [
    path('M7.5 13.5L7.5 5C7.5 1.7 12 1.7 12 5'),
    path('M14.5 13.5L14.5 5C14.5 1.7 19 1.7 19 5'),
    path('M7.5 7L14.5 7'),
    path('M7.5 10.5L14.5 10.5'),
    path('M2.5 17C4.1 15.5 5.7 15.5 7.25 17S10.4 18.5 12 17S15.2 15.5 16.75 17S19.9 18.5 21.5 17'),
    path('M2.5 20.5C4.1 19 5.7 19 7.25 20.5S10.4 22 12 20.5S15.2 19 16.75 20.5S19.9 22 21.5 20.5'),
  ],
  'hot-tub': () => [
    path('M3 11.5L21 11.5L21 17C21 19.2 19.2 21 17 21L7 21C4.8 21 3 19.2 3 17Z'),
    path('M9 11.5L9 21'),
    path('M15 11.5L15 21'),
    path('M7.5 8.5C6 7 9 5.5 7.5 3.5'),
    path('M12 8.5C10.5 7 13.5 5.5 12 3.5'),
    path('M16.5 8.5C15 7 18 5.5 16.5 3.5'),
  ],
  'sauna-bucket': (p) => [
    poly(
      [
        [3.5, 9.5],
        [16.5, 9.5],
        [15, 21],
        [5, 21],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M4 13L16 13'),
    path('M4.5 17.5L15.5 17.5'),
    path('M10.5 9.5L18.05 3.85'),
    path('M17 2.5L20.5 7'),
  ],
  'spa-bed': (p) => [
    round(5.5, 7, 2, p),
    path('M9 11.5C9 8.5 11 7.5 13.5 8S18.5 8.5 20.5 11.5'),
    rect(2.5, 11.5, 19, 3, R(1.5, p, 1.5)),
    path('M5 14.5L4 19'),
    path('M19 14.5L20 19'),
    path('M4.5 17L19.5 17'),
  ],
  'gym-bench': (p) => [
    rect(2.5, 13, 19, 3.5, R(1.7, p, 1.75)),
    path('M6.5 16.5L5 21'),
    path('M17.5 16.5L19 21'),
    rect(5.5, 3.5, 3, 7, R(1.2, p, 1.5)),
    rect(15.5, 3.5, 3, 7, R(1.2, p, 1.5)),
    path('M8.5 7L15.5 7'),
  ],
  'conference-table': (p) => [
    rect(3.5, 8.5, 17, 7, R(3.5, p, 3.5)),
    path('M6 5c0-3 4-3 4 0z'),
    path('M14 5c0-3 4-3 4 0z'),
    path('M6 19c0 3 4 3 4 0z'),
    path('M14 19c0 3 4 3 4 0z'),
  ],
  'rooftop-terrace': (p) => [
    rect(3, 13.5, 18, 8, R(1, p, 4)),
    path('M7 16.5L7 18.5'),
    path('M12 16.5L12 18.5'),
    path('M17 16.5L17 18.5'),
    path('M8.5 6.5C9 4 11 2.5 13.5 2.5S18 4 18.5 6.5Z'),
    path('M13.5 6.5L13.5 13.5'),
    path('M4 13.5L4 9.5L9 9.5L9 13.5'),
  ],
  'hostel-locker': (p) => [
    rect(4, 2.5, 16, 17, R(1.5, p, 8)),
    path('M12 2.5L12 19.5'),
    path('M6.5 6L9.5 6'),
    path('M14.5 6L17.5 6'),
    rect(14, 12.5, 4, 3.5, R(0.8, p, 1.75)),
    path('M15 12.5L15 11.5C15 10.2 17 10.2 17 11.5L17 12.5'),
    path('M7 19.5L7 21.5'),
    path('M17 19.5L17 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'lobby-sofa': P(7, ['swing'], swing([5, 6], [19.5, 14.5], 7)),
  'swimming-pool': P(6, ['lift'], lift(4, [12, 17], 1), lift(5, [12, 20.5], -1)),
  'hot-tub': P(6, ['lift'], lift([3, 4, 5], [12, 6], 1)),
  'sauna-bucket': P(5, ['swing'], swing([3, 4], [10.5, 9.5], 8)),
  'spa-bed': P(6, ['lift'], lift(1, [14.75, 11.5], 0.8)),
  'gym-bench': P(6, ['lift'], lift([3, 4, 5], [12, 7], 1.2)),
  'conference-table': P(5, ['pop'], pop(0, [12, 12], 0.08)),
  'rooftop-terrace': P(7, ['swing'], swing(4, [13.5, 6.5], 8)),
  'hostel-locker': P(8, ['rattle'], rattle([4, 5], [16, 10.52], 0.8)),
}
