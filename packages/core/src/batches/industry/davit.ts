// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  davit: 'industry',
  'fender-buoy': 'industry',
  'channel-marker': 'industry',
  'fog-horn': 'industry',
  'marine-radio': 'industry',
  'nautical-chart': 'industry',
  'parallel-ruler': 'industry',
}

export const recipes: Record<string, Recipe> = {
  davit: () => [
    path('M4.5 21.5L4.5 9C4.5 5 7.5 2.5 11.5 2.5S17 4.5 17 7'),
    path('M17 7L17 13'),
    path('M12.5 13L21.5 13C21 16 19.5 17.5 18 17.5L16 17.5C14.5 17.5 13 16 12.5 13Z'),
    path('M2.5 21.5L8.5 21.5'),
  ],
  'fender-buoy': (p) => [
    path('M12 2.5L12 6'),
    rect(7.5, 6, 9, 13, R(4.5, p, 4.5)),
    path('M7.5 10.5L16.5 10.5'),
    path('M7.5 14.5L16.5 14.5'),
    path('M12 19L12 21.5'),
  ],
  'channel-marker': (p) => [
    poly(
      [
        [9, 10],
        [15, 10],
        [17, 17.5],
        [7, 17.5],
      ],
      [0.8, 0.8, 0.8, 0.8],
      p,
    ),
    round(12, 4.5, 2, p),
    path('M12 6.5L12 10'),
    path('M8 14L16 14'),
    path('M2.5 20.5C4.1 19.2 5.7 19.2 7.3 20.5S10.4 21.8 12 20.5S15.2 19.2 16.8 20.5S19.9 21.8 21.5 20.5'),
  ],
  'fog-horn': () => [
    path('M4.5 21.5L4.5 13C4.5 9.5 7 7.5 10.5 7.5L17 3.5L17 15.5L10.5 11.5C9.3 11.5 8.5 12.5 8.5 14L8.5 21.5Z'),
    path('M19.5 7C21 8.5 21 11 19.5 12.5'),
    path('M2.5 21.5L11 21.5'),
  ],
  'marine-radio': (p) => [
    rect(7, 8, 10, 13.5, R(2, p, 5)),
    path('M9.5 8L9.5 2.5'),
    path('M14 8L14 5.5'),
    rect(9.5, 10.5, 5, 3.5, R(0.5, p, 1.75)),
    path('M10 17.5L14 17.5'),
  ],
  'nautical-chart': (p) => [
    rect(2.5, 3.5, 19, 17, R(2, p, 8.5)),
    path('M2.5 9C5.5 9 5.5 12.5 7.5 13S9.5 16 8.5 17.5S8.5 19.5 10 20.5'),
    round(15.5, 8, 1.5, p),
    path('M15.5 9.5L15.5 16'),
    path('M12 13C12 15 13.5 16 15.5 16S19 15 19 13'),
  ],
  'parallel-ruler': (p) => [
    rect(2.5, 5, 19, 4.5, R(1, p, 2.25)),
    rect(2.5, 14.5, 19, 4.5, R(1, p, 2.25)),
    path('M6 9.5L10 14.5'),
    path('M14 9.5L18 14.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  davit: P(4, ['lower'], lift([1, 2], [17, 7], -1)),
  'fender-buoy': P(5, ['swing'], swing(ALL, [12, 2.5], 8)),
  'channel-marker': P(5, ['bob'], swing([0, 1, 2, 3], [12, 18], 8)),
  'fog-horn': P(3, ['blast'], pop(1, [20, 9.75], 0.2)),
  'marine-radio': P(5, ['talk'], rattle(ALL, [12, 21.5], 0.8)),
  'nautical-chart': P(5, ['chart'], pop([2, 3, 4], [15.5, 11.25], 0.1)),
  'parallel-ruler': P(4, ['slide'], lift(0, [12, 7.25], 1)),
}
