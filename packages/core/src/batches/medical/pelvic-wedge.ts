// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, press, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'pelvic-wedge': 'medical',
  'spine-model': 'medical',
  'drop-table': 'medical',
  'cervical-pillow': 'medical',
  'lumbar-roll': 'medical',
  'posture-corrector': 'medical',
  'fetus-in-womb': 'medical',
  'ultrasound-probe': 'medical',
  'ultrasound-machine': 'medical',
  'ultrasound-image': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'pelvic-wedge': (p) => [
    poly(
      [
        [2.5, 18],
        [15, 18],
        [15, 9.5],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    pline(
      [
        [14.73, 10],
        [21.5, 6],
        [21.5, 14.5],
        [14.85, 17.85],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    pline(
      [
        [2.5, 18],
        [9, 14.5],
        [21.26, 6.41],
      ],
      [0, 0.5, 0],
      p,
    ),
  ],
  'spine-model': (p) => [
    rect(7.5, 2.5, 7, 2.5, R(1, p, 1.25)),
    rect(9, 7.5, 7, 2.5, R(1, p, 1.25)),
    rect(8.5, 12.5, 7, 2.5, R(1, p, 1.25)),
    rect(7, 17, 7, 2.5, R(1, p, 1.25)),
    path('M5 21.5L18 21.5'),
    path('M14.5 3.8L18 5M16 8.8L19.5 10M15.5 13.8L19 15M14 18.2L17 19.2'),
  ],
  'drop-table': (p) => [
    rect(2.5, 10.5, 5.5, 3, R(1.5, p, 1.5)),
    rect(9.5, 12.5, 5.5, 3, R(1.5, p, 1.5)),
    rect(16, 10.5, 5.5, 3, R(1.5, p, 1.5)),
    pline(
      [
        [5, 13.5],
        [5, 20.5],
        [19, 20.5],
        [19, 13.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M12 3v6M9.5 6.5 12 9l2.5-2.5'),
  ],
  'cervical-pillow': () => [
    path(
      'M2.5 16L2.5 10C2.5 7 6 6 8.5 7.5S13.5 10 16 8.5S21.5 8 21.5 11L21.5 16C21.5 17 20.5 17.5 19.5 17.5L4.5 17.5C3.5 17.5 2.5 17 2.5 16Z',
    ),
    path('M2.5 13C5.5 12 8.5 13.5 12 13.5S18.5 12 21.5 13'),
  ],
  'lumbar-roll': (p) => [
    rect(2.5, 7.5, 19, 10, R(5, p, 5)),
    path('M16.5 7.5C15 7.5 14 9.7 14 12.5S15 17.5 16.5 17.5'),
    path('M6.5 7.5L6.5 17.5'),
    path('M10 7.5L10 17.5'),
  ],
  'posture-corrector': (p) => [
    path('M8.5 2.5C8.5 5.5 6 6.5 3 7.5M15.5 2.5C15.5 5.5 18 6.5 21 7.5M5 10.5L5 21.5M19 10.5L19 21.5'),
    path('M6.91 5.72L17.5 16'),
    path('M17.09 5.72L6.5 16'),
    rect(5, 16, 14, 4, R(1, p, 2)),
  ],
  'fetus-in-womb': (p) => [
    round(12, 12, 9.5, p),
    round(10.5, 9, 3, p),
    path('M12.84 10.87C16 11.5 17.5 14 16.5 16.5S12 19.5 10 18S9.5 14.5 12.5 15.5'),
  ],
  'ultrasound-probe': () => [
    path(
      'M9.5 6C9.5 5 10 4.5 11 4.5L13 4.5C14 4.5 14.5 5 14.5 6C14.5 9 17.5 10.5 17.5 14.5C14.5 16.5 9.5 16.5 6.5 14.5C6.5 10.5 9.5 9 9.5 6Z',
    ),
    path('M12 4.5C12 1.5 15.5 1.5 18.5 3'),
    path('M8.5 18C10.5 19.5 13.5 19.5 15.5 18'),
    path('M6 20C9.5 22.2 14.5 22.2 18 20'),
  ],
  'ultrasound-machine': (p) => [
    rect(5, 2.5, 14, 9, R(2, p, 4.5)),
    path('M12 4.5L8.5 9C10.5 10.3 13.5 10.3 15.5 9Z'),
    poly(
      [
        [3.5, 14.5],
        [20.5, 14.5],
        [19, 17.5],
        [5, 17.5],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 11.5L12 14.5'),
    path('M8 17.5L6.5 21.5M16 17.5L17.5 21.5'),
  ],
  'ultrasound-image': (p) => [
    rect(2.5, 2.5, 19, 19, R(3, p, 9.5)),
    path('M12 5.5L5.5 16C9 19 15 19 18.5 16Z'),
    round(12, 13.5, 2, p),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'pelvic-wedge': P(3, ['settle'], press(ALL, [12, 18], 1)),
  'spine-model': P(6, ['sway'], swing([0, 1, 2, 3, 5], [10.5, 21], 4)),
  'drop-table': P(5, ['press'], press([1, 4], [12.25, 9.25], 1.2)),
  'cervical-pillow': P(2, ['press'], pop(ALL, [12, 17.5], 0.06)),
  'lumbar-roll': P(4, ['roll'], rattle(ALL, [12, 12.5], 1)),
  'posture-corrector': P(4, ['tighten'], press([1, 2], [12, 10.86], 0.8)),
  'fetus-in-womb': P(3, ['float'], swing([1, 2], [12, 12], 6)),
  'ultrasound-probe': P(4, ['scan'], ...stagger([2, 3], { x: 0, y: 1 })),
  'ultrasound-machine': P(5, ['scan'], pop(1, [12, 4.5], 0.12)),
  'ultrasound-image': P(3, ['throb'], pop(2, [12, 13.5], 0.2)),
}
