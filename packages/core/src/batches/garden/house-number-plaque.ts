// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'house-number-plaque': 'garden',
  'planter-box': 'garden',
  'tiered-plant-stand': 'garden',
  'obelisk-trellis': 'garden',
  'hanging-lantern': 'garden',
  'outdoor-sofa': 'garden',
  'garden-parasol-base': 'garden',
  'bistro-set': 'garden',
  'hammock-stand': 'garden',
  'outdoor-rug': 'garden',
}

export const recipes: Record<string, Recipe> = {
  'house-number-plaque': (p) => [
    rect(2.5, 6, 19, 12, R(3, p, 6)),
    path('M6 11L8 9.5L8 14.5'),
    pline(
      [
        [10.5, 9.5],
        [14, 9.5],
        [14, 12],
        [10.8, 12],
        [10.8, 14.5],
        [14, 14.5],
      ],
      [0, 0.5, 0.5, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [16, 9.5],
        [18.5, 9.5],
        [16.5, 14.5],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'planter-box': (p) => [
    rect(3, 14, 18, 7, R(1.5, p, 3.5)),
    path('M7 14L7 9.5'),
    path('M7 9.5C4.5 9.5 3.5 8 3.5 6C6 6 7 7.5 7 9.5Z'),
    path('M12 14L12 6.5'),
    round(12, 4.5, 2, p),
    path('M17 14L17 9.5C17 7.5 18 6 20.5 6C20.5 8 19.5 9.5 17 9.5'),
  ],
  'tiered-plant-stand': (p) => [
    path('M5 4L5 21.5'),
    path('M5 12L13 12'),
    path('M5 19L19 19'),
    poly(
      [
        [7, 7],
        [12, 7],
        [11, 12],
        [8, 12],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [13, 14],
        [18, 14],
        [17, 19],
        [14, 19],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M9.5 7C9.5 4.5 11 3 13.5 3C13.5 5.5 12 7 9.5 7Z'),
  ],
  'obelisk-trellis': (p) => [
    round(12, 4, 1.5, p),
    path('M11.33 5.34L6 21.5'),
    path('M12.67 5.34L18 21.5'),
    path('M9.85 10L14.15 10'),
    path('M7.85 16L16.15 16'),
    path('M11.5 21.5C15.5 18.5 14.5 17.5 12 15S12 11 12.5 10'),
  ],
  'hanging-lantern': (p) => [
    path('M12 2.5L12 4.5'),
    path('M7 9C7 6 9.2 4.5 12 4.5S17 6 17 9Z'),
    rect(8, 9, 8, 9, R(1, p, 4)),
    path('M7 18L17 18'),
    path('M10 18v1c0 3 4 3 4 0v-1'),
    path('M12 11.5Q14 14 12 15.5Q10 14 12 11.5Z'),
  ],
  'outdoor-sofa': () => [
    path('M5.5 11L5.5 7C5.5 4 7.5 4.5 12 4.5S18.5 4 18.5 7L18.5 11'),
    path('M2.5 11C2.5 9 5.5 9 5.5 11L5.5 13.5L18.5 13.5L18.5 11C18.5 9 21.5 9 21.5 11L21.5 17.5L2.5 17.5Z'),
    path('M12 4.5L12 13.5'),
    path('M4.5 17.5L4.5 20'),
    path('M19.5 17.5L19.5 20'),
  ],
  'garden-parasol-base': (p) => [
    path('M3.5 9C3.5 5.5 7.5 3 12 3S20.5 5.5 20.5 9Q18.38 7.2 16.25 9Q14.13 7.2 12 9Q9.88 7.2 7.75 9Q5.63 7.2 3.5 9Z'),
    path('M12 9L12 14'),
    rect(10.5, 14, 3, 3.5, R(0.5, p, 1.5)),
    path('M5.5 21.5C5.5 18.5 8 17.5 12 17.5S18.5 18.5 18.5 21.5Z'),
  ],
  'bistro-set': (p) => [
    path('M8 9L16 9'),
    path('M12 9L12 19.5'),
    path('M9 19.5L15 19.5'),
    pline(
      [
        [2.5, 5],
        [3.5, 13],
        [7, 13],
        [6, 19.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M3.5 12.87L3.5 19.5'),
    pline(
      [
        [21.5, 5],
        [20.5, 13],
        [17, 13],
        [18, 19.5],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M20.5 12.87L20.5 19.5'),
  ],
  'hammock-stand': (p) => [
    pline(
      [
        [2.5, 4.5],
        [7, 19.5],
        [17, 19.5],
        [21.5, 4.5],
      ],
      [0, 2, 2, 0],
      p,
    ),
    path('M4 9.5Q12 19.5 20 9.5Q12 13 4 9.5Z'),
  ],
  'outdoor-rug': (p) => [
    rect(6, 5.5, 12, 13, R(1, p, 6)),
    poly(
      [
        [12, 8.5],
        [15, 12],
        [12, 15.5],
        [9, 12],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M8 5.5L8 2.5M12 5.5L12 2.5M16 5.5L16 2.5'),
    path('M8 18.5L8 21.5M12 18.5L12 21.5M16 18.5L16 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'house-number-plaque': P(4, ['pop'], pop(ALL, [12, 12], 0.1)),
  'planter-box': P(6, ['swing'], swing([1, 2], [7, 14], 6), swing([3, 4], [12, 14], 6)),
  'tiered-plant-stand': P(6, ['swing'], swing(5, [9.5, 7], 8)),
  'obelisk-trellis': P(6, ['pop'], pop(ALL, [12, 21.5], 0.06)),
  'hanging-lantern': P(6, ['swing'], swing(ALL, [12, 2.5], 8)),
  'outdoor-sofa': P(5, ['press'], press([0, 2], [12, 8.98], 1)),
  'garden-parasol-base': P(4, ['swing'], swing(0, [12, 9], 8)),
  'bistro-set': P(7, ['bounce'], lift(ALL, [12, 19.5], 1)),
  'hammock-stand': P(2, ['swing'], swing(1, [12, 9.5], 6)),
  'outdoor-rug': P(4, ['pop'], pop(ALL, [12, 12], 0.08)),
}
