// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  minibus: 'transport',
  'school-bus-front': 'transport',
  roadster: 'transport',
  'segway-scooter': 'transport',
  'recumbent-bicycle': 'transport',
  'kick-sled': 'transport',
}

export const recipes: Record<string, Recipe> = {
  minibus: (p) => [
    pline(
      [
        [5, 17.5],
        [3, 17.5],
        [3, 5],
        [17, 5],
        [21, 10.5],
        [21, 17.5],
        [19, 17.5],
      ],
      [0, 2, 2, 2, 2, 2, 0],
      p,
    ),
    path('M9 17.5L15 17.5'),
    path('M3 11L21 11'),
    path('M8.5 5L8.5 11M14 5L14 11'),
    round(7, 17.5, 2, p),
    round(17, 17.5, 2, p),
  ],
  'school-bus-front': (p) => [
    rect(5, 3.5, 14, 15, R(3, p, 7)),
    rect(7.5, 8, 9, 5, R(1, p, 2.5)),
    path('M10 5.75L14 5.75'),
    path('M5 9L2.5 9L2.5 12M19 9L21.5 9L21.5 12'),
    path('M8 15.75L9.5 15.75M14.5 15.75L16 15.75'),
    path('M7.5 18.5L7.5 21M16.5 18.5L16.5 21'),
  ],
  roadster: (p) => [
    path(
      'M4.5 15.5L2.5 15.5L2.5 12.5C2.5 11 3.5 10 5 10L8 10C8.5 7.5 11.5 7.5 12 10L18 10.5C20.2 10.7 21.5 11.7 21.5 13.5L21.5 15.5L20 15.5',
    ),
    path('M9.5 15.5L15 15.5'),
    path('M14 10.2L12 6'),
    round(7, 15.5, 2.5, p),
    round(17.5, 15.5, 2.5, p),
  ],
  'segway-scooter': (p) => [
    round(10, 16, 5, p),
    round(10, 16, 1.5, p),
    rect(4, 6, 11, 2.5, R(1, p, 1.25)),
    path('M10 8.5L10 14.5'),
    path('M14 6L16 3'),
    path('M13.5 3L19 3'),
  ],
  'recumbent-bicycle': (p) => [
    round(5.5, 16, 3, p),
    round(18.5, 16.5, 3, p),
    pline(
      [
        [5.5, 16],
        [12, 16],
        [18.5, 16.5],
      ],
      [0, 1, 0],
      p,
    ),
    pline(
      [
        [4.5, 5],
        [8.5, 11.5],
        [12, 11.5],
        [12, 16],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    path('M12 16L15.5 7.5'),
    round(16, 6, 1.5, p),
  ],
  'kick-sled': (p) => [
    path('M2.5 20L17.5 20C20 20 21.5 18.5 21.5 16'),
    path('M6.5 20L6.5 4'),
    path('M4 4L10 4'),
    pline(
      [
        [6.5, 13.5],
        [16.5, 13.5],
        [16.5, 20],
      ],
      [0, 1.5, 0],
      p,
    ),
    path('M11 13.5L11 8.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  minibus: P(6, ['drive'], rattle(ALL, [12, 19.5], 0.8)),
  'school-bus-front': P(6, ['rumble'], rattle(ALL, [12, 21], 0.8)),
  roadster: P(5, ['rev'], rattle(ALL, [12, 18], 0.8)),
  'segway-scooter': P(6, ['lean'], swing(ALL, [10, 16], 8)),
  'recumbent-bicycle': P(6, ['pedal'], swing(ALL, [12, 12], 4)),
  'kick-sled': P(5, ['glide'], lift(ALL, [12, 12], 1)),
}
