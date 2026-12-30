// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'yogurt-maker': 'appliances',
  'ice-cream-maker': 'appliances',
  'pasta-cooker': 'appliances',
  'egg-cooker': 'appliances',
  'multi-cooker': 'appliances',
  'soda-maker': 'appliances',
  'water-dispenser': 'appliances',
  'water-filter-pitcher': 'appliances',
  'garbage-disposal': 'appliances',
  'under-counter-fridge': 'appliances',
}

export const recipes: Record<string, Recipe> = {
  'yogurt-maker': (p) => [
    path('M4 15.21L4 9C4 5 7.5 3 12 3S20 5 20 9L20 15.21'),
    rect(3, 15, 18, 6, R(2, p, 3)),
    rect(7, 9, 3.5, 6, R(1, p, 1.75)),
    rect(13.5, 9, 3.5, 6, R(1, p, 1.75)),
    dot(12, 18),
  ],
  'ice-cream-maker': (p) => [
    rect(4, 2.5, 16, 5, R(2, p, 2.5)),
    path('M12 7.5L12 10.5'),
    path(
      'M7.5 16C6 14.5 7 13 9 13C8.5 11.5 9.5 10.5 11 10.5C12 10.5 12.5 10.3 12.5 10.3C14 10.5 14.5 11.8 14 13C16 13 17 14.5 16.5 16Z',
    ),
    poly(
      [
        [7.5, 16],
        [16.5, 16],
        [12, 21.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
  ],
  'pasta-cooker': (p) => [
    rect(5, 10, 14, 11, R(2, p, 5.5)),
    path('M3 13.5L5 13.5'),
    path('M19 13.5L21 13.5'),
    path('M9 10L6.5 3'),
    path('M12 10L12 3'),
    path('M15 10L17.5 3'),
  ],
  'egg-cooker': (p) => [
    path('M4.11 14.21C4 8 7.5 4 12 4S20 8 19.89 14.21'),
    rect(3, 14, 18, 7, R(2, p, 3.5)),
    path('M12 7C13.7 7 15 9.3 15 11.2A3 3 0 0 1 9 11.2C9 9.3 10.3 7 12 7Z'),
    path('M10 17.5L14 17.5'),
    path('M12 2.5L12 4'),
  ],
  'multi-cooker': (p) => [
    path('M4 9C4 6 7.5 4.5 12 4.5S20 6 20 9Z'),
    rect(4.5, 9, 15, 12, R(3, p, 6)),
    rect(10.5, 2.5, 3, 2, R(0.5, p, 1)),
    rect(8, 12.5, 8, 4.5, R(1, p, 2.25)),
    path('M2.5 12L4.5 12'),
    path('M19.5 12L21.5 12'),
  ],
  'soda-maker': (p) => [
    poly(
      [
        [6, 2.5],
        [20, 2.5],
        [20, 21.5],
        [4, 21.5],
        [4, 18.5],
        [15.5, 18.5],
        [15.5, 6.5],
        [6, 6.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M8 6.5L11 6.5L11 9C12 9.8 12.5 10.5 12.5 12L12.5 18.5L6.5 18.5L6.5 12C6.5 10.5 7 9.8 8 9Z'),
    path('M6.5 13.5L12.5 13.5'),
  ],
  'water-dispenser': (p) => [
    path(
      'M8 2.5L16 2.5C17 2.5 17.5 3 17.5 4L17.5 8C17.5 9.5 15.5 9.5 15.5 11L8.5 11C8.5 9.5 6.5 9.5 6.5 8L6.5 4C6.5 3 7 2.5 8 2.5Z',
    ),
    rect(6, 11, 12, 10.5, R(2, p, 5.25)),
    rect(9, 14, 6, 7.5, R(1, p, 3)),
    path('M12 14L12 16'),
    dot(12, 18.5),
  ],
  'water-filter-pitcher': (p) => [
    poly(
      [
        [3, 4],
        [17, 4],
        [15.5, 21],
        [4.5, 21],
      ],
      [2, 2, 2, 2],
      p,
    ),
    path('M16.6 8L18.5 8C20.5 8 21.5 9.5 21.5 11.5S20 16.5 15.9 16.52'),
    rect(8, 4, 4.5, 8, R(2, p, 2.25)),
    path('M4.06 16C6.2 14.5 7.7 17 10 16S13.5 15.5 15.94 16'),
  ],
  'garbage-disposal': (p) => [
    path('M3 3h18c0 3-3 5-6 5H9c-3 0-6-2-6-5z'),
    rect(7, 11, 10, 10.5, R(3, p, 5)),
    path('M10 8L10 11'),
    path('M14 8L14 11'),
    path('M17 14L19 14C20.5 14 21.5 15 21.5 16.5L21.5 21.5'),
    path('M10 16L14 16'),
  ],
  'under-counter-fridge': (p) => [
    rect(2.5, 3, 19, 3, R(1, p, 1.5)),
    rect(5, 8.5, 14, 11, R(1.5, p, 5.5)),
    path('M16 11.5L16 14.5'),
    path('M7 19.5L7 21.5'),
    path('M17 19.5L17 21.5'),
    path('M10.5 11.5L10.5 16.5M8.3 12.8L12.7 15.3M12.7 12.8L8.3 15.3'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'yogurt-maker': P(5, ['lift'], lift(0, [12, 9.11], 1.2)),
  'ice-cream-maker': P(4, ['lift'], lift([2, 3], [11.7, 15.76], 1)),
  'pasta-cooker': P(6, ['boil'], rattle(ALL, [12, 21], 0.8)),
  'egg-cooker': P(5, ['boil'], rattle(ALL, [12, 21], 0.8)),
  'multi-cooker': P(6, ['rattle'], rattle([0, 2], [12, 5.75], 1)),
  'soda-maker': P(3, ['press'], press(0, [12, 21.5], 1.2)),
  'water-dispenser': P(5, ['bounce'], lift(0, [12, 11], 1)),
  'water-filter-pitcher': P(4, ['boil'], rattle(3, [10, 15.83], 1)),
  'garbage-disposal': P(6, ['rattle'], rattle(ALL, [12.25, 3], 1)),
  'under-counter-fridge': P(6, ['rattle'], rattle(5, [10.5, 14], 1)),
}
