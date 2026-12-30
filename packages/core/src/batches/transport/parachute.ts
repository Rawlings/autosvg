// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  parachute: 'transport',
  'rocket-launch': 'transport',
  'space-capsule': 'transport',
  'lunar-rover': 'transport',
  ufo: 'transport',
  paraglider: 'transport',
  seaplane: 'transport',
  'fighter-jet': 'transport',
}

export const recipes: Record<string, Recipe> = {
  parachute: (p) => [
    path('M3 11C3 6.3 7 3 12 3S21 6.3 21 11C19.5 9.5 16.5 9.5 15 11C13.5 9.5 10.5 9.5 9 11C7.5 9.5 4.5 9.5 3 11Z'),
    path('M3 11L10.5 17.5M9 11L10.5 17.5M15 11L13.5 17.5M21 11L13.5 17.5'),
    rect(9.5, 17.5, 5, 4, R(1, p, 2)),
  ],
  'rocket-launch': (p) => [
    path('M12 2.5C14.5 4.5 15.5 7 15.5 9.5L15.5 15L8.5 15L8.5 9.5C8.5 7 9.5 4.5 12 2.5Z'),
    round(12, 9, 1.5, p),
    path('M8.5 11L5.5 14L5.5 17L8.5 15M15.5 11L18.5 14L18.5 17L15.5 15'),
    path('M4 21.5C4 19.5 6.5 18.5 8 20C9 17.5 15 17.5 16 20C17.5 18.5 20 19.5 20 21.5'),
  ],
  'space-capsule': (p) => [
    path('M9.5 4L14.5 4L20 16.5L4 16.5Z'),
    path('M4 16.5C6 19 9 20 12 20S18 19 20 16.5'),
    round(12, 11, 2, p),
  ],
  'lunar-rover': (p) => [
    round(5.5, 18.5, 2.5, p),
    round(12, 18.5, 2.5, p),
    round(18.5, 18.5, 2.5, p),
    rect(3, 11.5, 18, 4.5, R(1.5, p, 2.25)),
    path('M8 11.5L8 7'),
    path('M5 4C5 5.7 6.3 7 8 7S11 5.7 11 4Z'),
    path('M17 11.5L17 8.5'),
    round(17, 7, 1.5, p),
  ],
  ufo: () => [
    path('M7.21 9.8C7 6.5 9 4 12 4S17 6.5 16.79 9.8'),
    path(
      'M7 9.5C4.3 10 2.5 11.2 2.5 12.5C2.5 14.4 6.7 15.5 12 15.5S21.5 14.4 21.5 12.5C21.5 11.2 19.7 10 17 9.5C16 11.5 8 11.5 7 9.5Z',
    ),
    path('M7 17.5L5.5 20.5'),
    path('M12 18L12 20.5'),
    path('M17 17.5L18.5 20.5'),
  ],
  paraglider: (p) => [
    path('M2.5 9C3.5 5 7.5 3 12 3S20.5 5 21.5 9C18.5 7.5 15.5 7 12 7S5.5 7.5 2.5 9Z'),
    path('M2.5 9L12 16.5L21.5 9M8.5 7.2L12 16.5L15.5 7.2'),
    round(12, 18, 1.5, p),
    path('M12 19.5L12 21.5L15.5 21.5'),
  ],
  seaplane: () => [
    path('M3 3L6 3L9.5 7L17 7C19.2 7 20.5 8.3 20.5 9.7S19.2 12 17.5 12L8.5 12C6.5 12 4.5 10.7 4 8.5Z'),
    path('M20.5 9.5L21.5 9.5M21.5 6L21.5 13'),
    path('M9.5 9.5L15 9.5'),
    path('M10 12L9 15M15.5 12L16.5 15M3.5 15L21 15C20.5 16.5 19 17.2 17 17.2L8 17.2C5.8 17.2 4.5 16.5 3.5 15Z'),
    path('M3 20C4.5 19 6 19 7.5 20S10.5 21 12 20S15 19 16.5 20S19.5 21 21 20'),
  ],
  'fighter-jet': (p) => [
    poly(
      [
        [12, 2],
        [14, 8.5],
        [14, 11],
        [21, 16],
        [21, 17.5],
        [14.5, 17],
        [14, 18.5],
        [16, 20],
        [16, 21],
        [8, 21],
        [8, 20],
        [10, 18.5],
        [9.5, 17],
        [3, 17.5],
        [3, 16],
        [10, 11],
        [10, 8.5],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M12 8.5L12 12.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  parachute: P(3, ['swing'], swing(ALL, [12, 3], 8)),
  'rocket-launch': P(4, ['lift'], lift([0, 1, 2], [12, 9.75], 1.5)),
  'space-capsule': P(3, ['lift'], lift(ALL, [12, 12], 1)),
  'lunar-rover': P(8, ['rattle'], rattle(ALL, [12, 12.5], 0.8)),
  ufo: P(5, ['lift'], lift(ALL, [12, 12.25], 1)),
  paraglider: P(4, ['swing'], swing(ALL, [12, 3], 8)),
  seaplane: P(5, ['lift'], lift([0, 1, 2, 3], [12.25, 10.1], 1)),
  'fighter-jet': P(2, ['lift'], lift(ALL, [12, 12.09], 1)),
}
