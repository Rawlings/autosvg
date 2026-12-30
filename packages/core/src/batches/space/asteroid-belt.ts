// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'asteroid-belt': 'space',
  'exoplanet-transit': 'space',
  aurora: 'space',
  'moon-crater': 'space',
  quasar: 'space',
  wormhole: 'space',
  'gravity-well': 'space',
  'moon-phases': 'space',
  'waxing-gibbous': 'space',
  'blood-moon': 'space',
}

export const recipes: Record<string, Recipe> = {
  'asteroid-belt': (p) => [
    path('M3 13.5C7.5 13.5 10.5 16.5 10.5 21'),
    poly(
      [
        [4.5, 4],
        [7.5, 3],
        [8.5, 5.5],
        [6.5, 7.5],
        [4, 6.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [11.5, 6],
        [14.5, 7],
        [14, 9.5],
        [11.5, 9],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [16.5, 11],
        [19, 10],
        [21, 12],
        [19.5, 14.5],
        [17, 13.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [16.5, 17.5],
        [19.5, 17],
        [20.5, 19.5],
        [18, 21],
        [16, 19.5],
      ],
      [1, 1, 1, 1, 1],
      p,
    ),
    dot(16.5, 4.5),
    dot(11.5, 13.5),
  ],
  'exoplanet-transit': (p) => [
    round(12, 9.5, 7, p),
    round(10, 10.5, 2, p),
    path('M2.5 19.5L7 19.5C8.5 19.5 8.5 21.5 10 21.5L14 21.5C15.5 21.5 15.5 19.5 17 19.5L21.5 19.5'),
  ],
  aurora: (p) => [
    path('M4 4.5L4 11'),
    path('M8 2.5L8 9.5'),
    path('M12 5L12 11.5'),
    path('M16 3.5L16 10.5'),
    path('M20 2.5L20 8.5'),
    path('M2.5 13.8C6 10.8 9 15 13 13.5S18.5 11 21.5 12'),
    pline(
      [
        [2.5, 21.5],
        [8, 18],
        [11, 20.5],
        [15, 17],
        [21.5, 21.5],
      ],
      [0, 1, 1, 1, 0],
      p,
    ),
  ],
  'moon-crater': (p) => [
    round(12, 12, 9.5, p),
    round(13, 13, 3.5, p),
    dot(13, 13),
    path('M13 7.5L13 5M8 10L6 8.5M10 18L8.11 20.67M18.5 13L21.44 13'),
    dot(7.5, 14),
  ],
  quasar: (p) => [
    path('M2.5 14.5C1.8 12.8 5.5 10.5 11 9.3S21 8 21.5 9.5S18.5 13.5 13 14.7S3.2 16.2 2.5 14.5Z'),
    round(12, 12, 2.5, p),
    poly(
      [
        [11, 6.5],
        [9, 2.5],
        [15, 2.5],
        [13, 6.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [11, 17.5],
        [9, 21.5],
        [15, 21.5],
        [13, 17.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
  ],
  wormhole: () => [
    path('M2.5 5C2.5 3.6 6.8 2.5 12 2.5S21.5 3.6 21.5 5S17.2 7.5 12 7.5S2.5 6.4 2.5 5Z'),
    path('M2.5 5C3 9 9 9.5 9 12S3 15 2.5 19'),
    path('M21.5 5C21 9 15 9.5 15 12S21 15 21.5 19'),
    path('M2.5 19C2.5 20.4 6.8 21.5 12 21.5S21.5 20.4 21.5 19'),
    path('M9 12C9.5 12.8 14.5 12.8 15 12'),
  ],
  'gravity-well': (p) => [
    path('M2.5 7.5C2.5 5.3 6.8 3.5 12 3.5S21.5 5.3 21.5 7.5S17.2 11.5 12 11.5S2.5 9.7 2.5 7.5Z'),
    path('M2.5 7.5C7.5 10 6.5 21 12 21S16.5 10 21.5 7.5'),
    round(12, 16, 2, p),
  ],
  'moon-phases': (p) => [
    round(7, 7, 4, p),
    round(17, 7, 4, p),
    round(17, 17, 4, p),
    round(7, 17, 4, p),
    path('M7 3Q11 7 7 11'),
    path('M17 3V11'),
    path('M17 13Q13 17 17 21'),
  ],
  'waxing-gibbous': (p) => [
    path('M12 2.5A9.5 9.5 0 0 1 12 21.5C8.5 21.5 6.5 17 6.5 12S8.5 2.5 12 2.5Z'),
    path('M8.28 4.8L6 5.5M3.3 9.2L2.8 11M2.8 13L3.3 14.8M6 18.5L8.28 19.2'),
    round(14, 9, 2, p),
    dot(16.5, 14.5),
    dot(11.5, 16),
  ],
  'blood-moon': (p) => [
    path(
      'M4.6 15.2A8.5 8.5 0 1 1 19.4 15.2C18.2 15.4 17.5 15.9 17.5 16.9C17.5 18.4 15.5 18.4 15.5 16.9C15.5 15.4 13.5 15.4 13.5 17.4L13.5 19.7C13.5 21.7 10.5 21.7 10.5 19.7L10.5 16.9C10.5 15.4 8.5 15.4 8.5 16.9C8.5 18.4 6.5 18.4 6.5 16.9C6.5 15.9 5.8 15.4 4.6 15.2Z',
    ),
    round(9, 9, 1.5, p),
    dot(15, 11.5),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'asteroid-belt': P(7, ['orbit'], swing([1, 2, 3, 4], [3.5, 20.5], 8)),
  'exoplanet-transit': P(3, ['transit'], lift(1, [10, 10.5], 2)),
  aurora: P(7, ['shimmer'], pop([0, 2, 4], [12, 7], 0.1)),
  'moon-crater': P(5, ['impact'], pop([1, 2], [13, 13], 0.1)),
  quasar: P(4, ['pulse'], pop([2, 3], [12, 12], 0.06)),
  wormhole: P(5, ['warp'], pop(4, [12, 12.3], 0.2)),
  'gravity-well': P(3, ['sink'], lift(2, [12, 16], 2)),
  'moon-phases': P(7, ['cycle'], pop([0, 1, 2, 3], [12, 12], 0.08)),
  'waxing-gibbous': P(5, ['wax'], pop(0, [14, 12], 0.06)),
  'blood-moon': P(3, ['drip'], lift(0, [12, 2.52], 0.8)),
}
