// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'fish-farm-pen': 'tools',
  'aerator-wheel': 'tools',
  'feed-spreader': 'tools',
  'hatchery-tank': 'tools',
  'dip-net': 'tools',
  'gill-net': 'tools',
  trident: 'tools',
}

export const recipes: Record<string, Recipe> = {
  'fish-farm-pen': () => [
    path('M12 4C6.5 4 2.5 5.5 2.5 7.5S6.5 11 12 11S21.5 9.5 21.5 7.5S17.5 4 12 4Z'),
    path('M2.5 7.5L2.5 14C2.5 18 6.5 21 12 21S21.5 18 21.5 14L21.5 7.5'),
    path('M8 16C10 13 13 13 14.5 16C13 19 10 19 8 16Z'),
    path('M14.5 16L17 13.8L17 18.2Z'),
  ],
  'aerator-wheel': (p) => [
    round(12, 11, 5, p),
    dot(12, 11),
    path('M12 6V3m-2 0h4M17 11h3m0-2v4M7 11H4m0-2v4'),
    path('M15.5 7.5L18 5M16.5 3.5L19.5 6.5M8.5 7.5L6 5M4.5 6.5L7.5 3.5'),
    path('M2.5 20C4.5 18.5 5.5 18.5 7.5 20S10.5 21.5 12 20S15 18.5 17 20S20 21.5 21.5 20'),
  ],
  'feed-spreader': (p) => [
    poly(
      [
        [4, 3],
        [20, 3],
        [15, 11],
        [9, 11],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 11L12 14'),
    path('M7 14L17 14'),
    dot(5, 17),
    dot(9, 19),
    dot(12, 21),
    dot(15, 19),
  ],
  'hatchery-tank': () => [
    path('M3 4L3 17C3 19 4 20 6 20L18 20C20 20 21 19 21 17L21 4'),
    path('M3 8L21 8'),
    path('M9 13C11 10 14 10 15.5 13C14 16 11 16 9 13Z'),
    path('M9 13L6.5 11L6.5 15Z'),
    dot(18, 16.5),
    dot(15, 17),
  ],
  'dip-net': () => [
    path('M8 7C8 5 10.5 3.5 14.5 3.5S21 5 21 7S18.5 10.5 14.5 10.5S8 9 8 7Z'),
    path('M8 7C8 14 11 18 14.5 18S21 14 21 7'),
    path('M11 10C11 13 13.5 16 17.5 17'),
    path('M18 10C18 13 15.5 16 11.5 17'),
    path('M9.1 13.46L3 21'),
  ],
  'gill-net': (p) => [
    rect(3, 6, 18, 12, 0),
    path('M9 6L9 18'),
    path('M15 6L15 18'),
    path('M3 12L21 12'),
    round(7, 4, 1.5, p),
    round(17, 4, 1.5, p),
    dot(6, 21),
    dot(18, 21),
  ],
  trident: () => [
    path('M12 3L12 21.5'),
    path('M5.5 4L5.5 8C5.5 11.5 8 13.5 12 13.5S18.5 11.5 18.5 8L18.5 4'),
    path('M3.5 6L5.5 4L7.5 6'),
    path('M10 5L12 3L14 5'),
    path('M16.5 6L18.5 4L20.5 6'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'fish-farm-pen': P(4, ['bob'], lift([2, 3], [12.5, 16], 1.2)),
  'aerator-wheel': P(5, ['swing'], swing([0, 1, 2, 3], [12, 11], 20)),
  'feed-spreader': P(7, ['rattle'], rattle([0, 1, 2], [12, 3], 0.8)),
  'hatchery-tank': P(6, ['bob'], lift([2, 3], [11, 13], 1.2)),
  'dip-net': P(5, ['swing'], swing(ALL, [3, 21], 8)),
  'gill-net': P(8, ['swing'], swing(ALL, [12, 2.5], 4)),
  trident: P(5, ['press'], press(ALL, [12, 21.5], 1)),
}
