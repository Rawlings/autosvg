// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'coordinate-measuring-machine': 'instruments',
  'optical-comparator': 'instruments',
  'surface-roughness-tester': 'instruments',
  'hardness-tester': 'instruments',
  'tensile-tester': 'instruments',
  'torque-tester': 'instruments',
  'vibration-meter': 'instruments',
  stroboscope: 'instruments',
  borescope: 'instruments',
  'ultrasonic-thickness-probe': 'instruments',
}

export const recipes: Record<string, Recipe> = {
  'coordinate-measuring-machine': (p) => [
    pline(
      [
        [4, 16],
        [4, 3],
        [20, 3],
        [20, 16],
      ],
      [0, 1.5, 1.5, 0],
      p,
    ),
    rect(10, 3, 4, 6, R(1, p, 2)),
    path('M12 9L12 11.5'),
    round(12, 13, 1.5, p),
    rect(2.5, 16, 19, 4.5, R(1.5, p, 2.25)),
  ],
  'optical-comparator': (p) => [
    rect(4, 2.5, 16, 14, R(3, p, 7)),
    round(12, 9.5, 4.5, p),
    path('M12 7L12 12M9.5 9.5L14.5 9.5'),
    rect(7, 16.5, 10, 5, R(1, p, 2.5)),
  ],
  'surface-roughness-tester': (p) => [
    rect(5, 3.5, 14, 9, R(2, p, 4.5)),
    rect(8, 6.5, 8, 3, R(0.5, p, 1.5)),
    path('M16 12.5L16 17'),
    path('M14.5 17L17.5 17L16 18.5Z'),
    path('M2.5 21L5 19L7.5 21L10 19L12.5 21L15 19L17.5 21L21.5 19.5'),
  ],
  'hardness-tester': (p) => [
    pline(
      [
        [5.5, 21],
        [5.5, 3],
        [16.5, 3],
        [16.5, 8],
      ],
      [0, 2, 2, 0],
      p,
    ),
    poly(
      [
        [14.5, 8],
        [18.5, 8],
        [16.5, 12],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    rect(11.5, 16, 10, 5, R(1, p, 2.5)),
    path('M2.5 21L11.79 21'),
  ],
  'tensile-tester': () => [
    path('M4 3L4 21'),
    path('M20 3L20 21'),
    path('M4 5L20 5'),
    path('M2.5 21L21.5 21'),
    path('M10 8L14 8L14 10C13 10.8 13 11.2 13 12S13 13.2 14 14L14 16L10 16L10 14C11 13.2 11 12.8 11 12S11 10.8 10 10Z'),
    path('M12 5v3M12 16v5'),
  ],
  'torque-tester': (p) => [
    rect(3.5, 14, 17, 7, R(2, p, 3.5)),
    path('M8 17.5L13 17.5'),
    dot(16.5, 17.5),
    round(9, 7, 3, p),
    path('M12 7L21 7'),
    path('M9 10L9 14'),
  ],
  'vibration-meter': (p) => [
    rect(3, 6, 10, 15, R(2, p, 5)),
    rect(5.5, 8.5, 5, 4, R(0.5, p, 2)),
    dot(8, 17),
    path('M13 9L16 9C17.5 9 18 9.8 18 11L18 14'),
    rect(16, 14, 4, 7, R(1, p, 2)),
    path('M16 4L17.5 6L19.5 2L21 4'),
  ],
  stroboscope: (p) => [
    rect(3, 7, 10, 7, R(2, p, 3.5)),
    poly(
      [
        [13, 8.5],
        [15.5, 6],
        [15.5, 15],
        [13, 12.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M5.5 14L4.5 20.5L8.5 20.5L9.5 14'),
    path('M18.5 10.5L21.5 10.5M18 6.5L20.5 4.5M18 14.5L20.5 16.5'),
  ],
  borescope: (p) => [
    rect(3, 3, 9, 9, R(2, p, 4.5)),
    poly(
      [
        [5, 12],
        [9, 12],
        [8, 20],
        [4, 20],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M12 6L15 6C18.5 6 20.5 8 20.5 10.5S18.5 14 16.5 14S13 15.5 13 17.5'),
    round(13, 19.5, 2, p),
    rect(5.5, 5.5, 4, 4, R(0.5, p, 2)),
  ],
  'ultrasonic-thickness-probe': (p) => [
    rect(3, 2.5, 9, 11, R(2, p, 4.5)),
    rect(5, 5, 5, 3.5, R(0.5, p, 1.75)),
    path('M12 8L14.5 8C16.5 8 17.5 9 17.5 11L17.5 12'),
    rect(15, 12, 5, 5, R(1, p, 2.5)),
    rect(3, 19, 18, 2.5, R(0.5, p, 1.25)),
    path('M16.5 17L16.5 19M18.5 17L18.5 19'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'coordinate-measuring-machine': P(5, ['press'], press([2, 3], [12, 9], 1.2)),
  'optical-comparator': P(4, ['swing'], swing(2, [12, 9.5], 45)),
  'surface-roughness-tester': P(5, ['rattle'], rattle([2, 3], [16, 15.5], 0.9)),
  'hardness-tester': P(4, ['press'], press(1, [16.5, 8], 1.5)),
  'tensile-tester': P(6, ['lift'], lift(2, [12, 5], 0.8)),
  'torque-tester': P(6, ['swing'], swing([3, 4], [9, 7], 14)),
  'vibration-meter': P(6, ['rattle'], rattle(4, [18, 17.5], 0.9)),
  stroboscope: P(4, ['pop'], pop(3, [15.5, 10.5], 0.2)),
  borescope: P(5, ['swing'], swing(3, [13, 14], 8)),
  'ultrasonic-thickness-probe': P(6, ['press'], press(3, [17.5, 17], 1)),
}
