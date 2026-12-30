// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'crawler-transporter': 'space',
  'assembly-building': 'space',
  spaceport: 'space',
  'tracking-dish': 'space',
  'recovery-ship': 'space',
  'parachute-cluster': 'space',
  'retro-thrusters': 'space',
  'reaction-wheel': 'space',
  'star-tracker-sensor': 'space',
  'radio-antenna-boom': 'space',
}

export const recipes: Record<string, Recipe> = {
  'crawler-transporter': (p) => [
    path('M9.5 12L9.5 6C9.5 4.5 10.5 3.2 12 2.5C13.5 3.2 14.5 4.5 14.5 6L14.5 12Z'),
    path('M3 13L21 13'),
    path('M6 13L6 16.5'),
    path('M18 13L18 16.5'),
    rect(2.5, 16.5, 19, 5, R(2.5, p, 2.5)),
    path('M6.5 19L17.5 19'),
  ],
  'assembly-building': (p) => [
    pline(
      [
        [7, 21],
        [7, 3],
        [21, 3],
        [21, 21],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    rect(11, 8, 6, 13, 0),
    path('M11 12.5L17 12.5'),
    path('M11 16.5L17 16.5'),
    pline(
      [
        [7, 14],
        [3, 14],
        [3, 21],
      ],
      [0, 1, 0],
      p,
    ),
    path('M3 21L21 21'),
  ],
  spaceport: (p) => [
    path('M14.5 14.5L14.5 8C14.5 5.5 16 4 17 3C18 4 19.5 5.5 19.5 8L19.5 14.5Z'),
    path('M15.5 17L17 18.5L18.5 17'),
    poly(
      [
        [3, 6],
        [11, 6],
        [9.5, 10.5],
        [4.5, 10.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M5.5 10.5L5.5 21'),
    path('M8.5 10.5L8.5 21'),
    path('M2.5 21L21.5 21'),
  ],
  'tracking-dish': (p) => [
    path('M4.5 6.5C3 10.5 4.7 15 8.5 17S17 18 19.5 14.5Z'),
    path('M12.21 10.61L17.5 5.5'),
    round(18.5, 4.5, 1.5, p),
    poly(
      [
        [9.5, 17.5],
        [13.5, 17],
        [16, 21.5],
        [7, 21.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
  ],
  'recovery-ship': (p) => [
    poly(
      [
        [2.5, 15.5],
        [21.5, 15.5],
        [19, 20.5],
        [5, 20.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    pline(
      [
        [14, 15.5],
        [14, 4],
        [7, 4],
      ],
      [0, 1, 0],
      p,
    ),
    path('M7 4L7 7.5'),
    poly(
      [
        [5.5, 7.5],
        [8.5, 7.5],
        [10.5, 12],
        [3.5, 12],
      ],
      [1, 1, 1, 1],
      p,
    ),
    rect(16, 11.5, 4, 4, R(0.5, p, 2)),
  ],
  'parachute-cluster': (p) => [
    path('M8.5 6A3.5 3.5 0 0 1 15.5 6Z'),
    path('M2.5 11A3.5 3.5 0 0 1 9.5 11Z'),
    path('M14.5 11A3.5 3.5 0 0 1 21.5 11Z'),
    poly(
      [
        [10.5, 16.5],
        [13.5, 16.5],
        [15.5, 21],
        [8.5, 21],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M6 11L11 16.5'),
    path('M18 11L13 16.5'),
  ],
  'retro-thrusters': () => [
    path('M9.5 3L14.5 3L19 12L5 12Z'),
    path('M5.5 14.5L3 19'),
    path('M18.5 14.5L21 19'),
    path('M10 14.5L10 18.5'),
    path('M14 14.5L14 18.5'),
    path('M3 21.5L21 21.5'),
  ],
  'reaction-wheel': (p) => [
    round(12, 12, 5.5, p),
    round(12, 12, 1.5, p),
    path('M3 10.5C4 6 7.5 3 12 3C14.5 3 16.5 3.8 18 5.5'),
    path('M18.5 2.5L18.5 5.5L15.5 5.5'),
    path('M21 13.5C20 18 16.5 21 12 21C9.5 21 7.5 20.2 6 18.5'),
    path('M5.5 21.5L5.5 18.5L8.5 18.5'),
  ],
  'star-tracker-sensor': (p) => [
    rect(3, 14, 11, 7, R(1.5, p, 3.5)),
    poly(
      [
        [5.5, 14],
        [2.5, 5.5],
        [14.5, 5.5],
        [11.5, 14],
      ],
      [1, 1, 1, 1],
      p,
    ),
    round(8.5, 17.5, 1.5, p),
    path('M18.5 3C18.9 5 19.5 5.6 21.5 6C19.5 6.4 18.9 7 18.5 9C18.1 7 17.5 6.4 15.5 6C17.5 5.6 18.1 5 18.5 3Z'),
  ],
  'radio-antenna-boom': (p) => [
    rect(3, 14, 7.5, 7.5, R(1.5, p, 3.75)),
    path('M9.5 14L15.09 8.91'),
    round(16.5, 7.5, 2, p),
    path('M13.5 3.8C16.5 2.3 19.5 3.3 21 5.8'),
    path('M20.5 10C21 11 21 12 20.5 13.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'crawler-transporter': P(6, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'assembly-building': P(6, ['press'], press(ALL, [12, 21], 1)),
  spaceport: P(6, ['lift'], lift([0, 1], [17, 10.75], 1.2)),
  'tracking-dish': P(4, ['swing'], swing([0, 1, 2], [11.5, 17], 7)),
  'recovery-ship': P(5, ['swing'], swing([2, 3], [7, 4], 7)),
  'parachute-cluster': P(6, ['swing'], swing(ALL, [12, 2.5], 5)),
  'retro-thrusters': P(6, ['lift'], lift(0, [12, 7.5], 1.2)),
  'reaction-wheel': P(6, ['swing'], swing([2, 3, 4, 5], [12, 12], 20)),
  'star-tracker-sensor': P(4, ['pop'], pop(3, [18.5, 6], 0.15)),
  'radio-antenna-boom': P(5, ['pop'], pop([3, 4], [13.5, 13.5], 0.08)),
}
