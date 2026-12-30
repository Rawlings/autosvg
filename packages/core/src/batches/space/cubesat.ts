// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  cubesat: 'space',
  'communications-satellite': 'space',
  'weather-satellite': 'space',
  'space-telescope': 'space',
  'solar-sail': 'space',
  'ion-thruster': 'space',
  'heat-shield': 'space',
  'reentry-capsule': 'space',
  'splashdown-capsule': 'space',
  'descent-parachute': 'space',
}

export const recipes: Record<string, Recipe> = {
  cubesat: (p) => [
    poly(
      [
        [12, 6.5],
        [18.5, 10],
        [18.5, 17.5],
        [12, 21],
        [5.5, 17.5],
        [5.5, 10],
      ],
      [1, 1, 1, 1, 1, 1],
      p,
    ),
    path('M5.64 10.09L12 13.5L18.36 10.09M12 13.5L12 20.86'),
    path('M8.5 8.5L4 3'),
    path('M15.5 8.5L20 3'),
  ],
  'communications-satellite': (p) => [
    rect(9, 8.5, 6, 9, R(1.5, p, 3)),
    rect(2.5, 10, 4, 6, R(1, p, 2)),
    rect(17.5, 10, 4, 6, R(1, p, 2)),
    path('M6.5 13L9 13M15 13L17.5 13'),
    path('M8.5 3.5C9 5.5 10.3 6.5 12 6.5S15 5.5 15.5 3.5M12 6.5L12 8.5'),
    path('M10 20.5L14 20.5M12 17.5L12 20.5'),
  ],
  'weather-satellite': (p) => [
    rect(9.5, 4, 5, 5, R(1, p, 2.5)),
    rect(2.5, 4.5, 4.5, 4, R(0.5, p, 2)),
    rect(17, 4.5, 4.5, 4, R(0.5, p, 2)),
    path('M7 6.5L9.5 6.5M14.5 6.5L17 6.5'),
    path(
      'M7 21C4.5 21 3.5 19.5 3.5 18S5 15 7 15.5C7.5 13 9.5 12 12 12S16.5 13.5 16.5 16C19 15.5 20.5 17 20.5 18.5S19 21 17 21Z',
    ),
  ],
  'space-telescope': (p) => [
    rect(8.5, 5.5, 7, 16, R(1.5, p, 3.5)),
    rect(2.5, 10, 3.5, 9, R(0.5, p, 1.75)),
    rect(18, 10, 3.5, 9, R(0.5, p, 1.75)),
    path('M6 14.5L8.5 14.5M15.5 14.5L18 14.5'),
    path('M9.17 5.75L17 2.5'),
    path('M8.5 16.5L15.5 16.5'),
  ],
  'solar-sail': (p) => [
    poly(
      [
        [13, 4.5],
        [21.5, 13],
        [13, 21.5],
        [4.5, 13],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M13 4.91L13 11M13 15L13 21.09M5 13L11 13M15 13L21 13'),
    rect(11, 11, 4, 4, R(0.5, p, 2)),
    path('M2.5 7.5A5 5 0 0 0 7.5 2.5'),
  ],
  'ion-thruster': (p) => [
    rect(2.5, 6, 8, 12, R(2, p, 4)),
    pline(
      [
        [10.5, 9],
        [13, 9],
        [13, 15],
        [10.5, 15],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M6 6L6 18'),
    path('M15.5 12L17 12M19.5 12L21.5 12M15.5 9L17 8.3M19 7.3L21 6.3M15.5 15L17 15.7M19 16.7L21 17.7'),
  ],
  'heat-shield': (p) => [
    path('M2.5 6L21.5 6C20.5 11 16.7 13.5 12 13.5S3.5 11 2.5 6Z'),
    path('M7 21.5C6 20 8 19 7 17M12 21.5C11 20 13 19 12 17M17 21.5C16 20 18 19 17 17'),
    pline(
      [
        [7, 6],
        [7, 3.5],
        [17, 3.5],
        [17, 6],
      ],
      [0, 1, 1, 0],
      p,
    ),
  ],
  'reentry-capsule': () => [
    path('M9 12.5L15 12.5L18.5 18.5C16.5 22 7.5 22 5.5 18.5Z'),
    path(
      'M5 15C3 11 4.5 9.5 5 7.5C6.5 8.5 7.5 9 7.5 10.5C8 8 10 5.5 12 3.5C14 5.5 16 8 16.5 10.5C16.5 9 17.5 8.5 19 7.5C19.5 9.5 21 11 19 15',
    ),
  ],
  'splashdown-capsule': (p) => [
    path('M9.5 4.5L14.5 4.5L19 14C17 16.5 7 16.5 5 14Z'),
    round(12, 10.5, 2, p),
    path('M2.5 19C4.5 17 5.5 21 7.5 19S10.5 21 12.5 19S15.5 21 17.5 19S20 20 21.5 19'),
    path('M4 8.5L2.5 7M20 8.5L21.5 7'),
  ],
  'descent-parachute': () => [
    path('M3 10C3 5.5 7 2.5 12 2.5S21 5.5 21 10C19 8.5 17 8.5 15 10C13 8.5 11 8.5 9 10C7 8.5 5 8.5 3 10Z'),
    path('M3 10l7 7M21 10l-7 7M9 10l2 7M15 10l-2 7'),
    path('M10 17L14 17L16 20.5C14 22 10 22 8 20.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  cubesat: P(4, ['tumble'], swing(ALL, [12, 14], 8)),
  'communications-satellite': P(6, ['broadcast'], lift(ALL, [12, 12], 0.8)),
  'weather-satellite': P(5, ['orbit'], lift([0, 1, 2, 3], [12, 6.5], 1)),
  'space-telescope': P(6, ['slew'], swing(ALL, [12, 14], 8)),
  'solar-sail': P(4, ['sail'], swing([0, 1, 2], [13, 13], 10)),
  'ion-thruster': P(4, ['thrust'], lift(3, [18.5, 12], 1)),
  'heat-shield': P(3, ['heat'], lift(1, [12, 19.25], 1)),
  'reentry-capsule': P(2, ['burn'], flicker(1, [12, 13])),
  'splashdown-capsule': P(4, ['bob'], lift([0, 1], [12, 10.19], 1)),
  'descent-parachute': P(3, ['drift'], swing(ALL, [12, 3], 6)),
}
