// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'footprint-arch': 'medical',
  'callus-file': 'medical',
  'nail-nipper': 'medical',
  'foot-scanner': 'medical',
  'brannock-device': 'medical',
  'bunion-foot': 'medical',
  'spine-adjust-table': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'footprint-arch': (p) => [
    path('M7.5 9C10 7.5 16 8 17 11C18 14 14.5 14 14.5 17C14.5 22 8.5 23 8 18.5C7.5 15 5 11 7.5 9Z'),
    path('M7.8 11C11.5 12.5 12 16 8.05 18.85'),
    round(8.5, 4.5, 2, p),
    dot(12.5, 4),
    dot(15, 5.5),
    dot(17.5, 7.5),
  ],
  'callus-file': (p) => [
    poly(
      [
        [15.04, 2.15],
        [21.17, 7.29],
        [13.14, 16.87],
        [7.01, 11.73],
      ],
      [4, 4, 4, 4],
      p,
    ),
    poly(
      [
        [8.92, 13.33],
        [11.22, 15.26],
        [7.04, 20.24],
        [4.74, 18.31],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M14 6.5L15.46 10.99M12.07 8.8L13.53 13.29M16.44 5.93L17.39 8.69'),
  ],
  'nail-nipper': (p) => [
    path('M11.8 2.5C9 3.5 7.5 7 10.5 11L11.8 9Z'),
    path('M12.2 2.5C15 3.5 16.5 7 13.5 11L12.2 9Z'),
    round(12, 12, 1.5, p),
    path('M11 13.2C9 15.5 6 17 6.5 21.5M13 13.2C15 15.5 18 17 17.5 21.5'),
    path('M7.84 16.49L12 19L16.16 16.49'),
  ],
  'foot-scanner': () => [
    path(
      'M2.5 7V4C2.5 3.2 3.2 2.5 4 2.5H7M17 2.5H20C20.8 2.5 21.5 3.2 21.5 4V7M21.5 17V20C21.5 20.8 20.8 21.5 20 21.5H17M7 21.5H4C3.2 21.5 2.5 20.8 2.5 20V17',
    ),
    path('M9.5 11C11 9.5 15 9.8 15 12C15 14 13.5 14 13.5 16.5C13.5 19.5 9.5 19.5 9.5 16.5C9.5 14.5 8 12.5 9.5 11Z'),
    dot(9.5, 7),
    dot(12.5, 6.5),
    dot(15, 8),
    path('M2.5 12L21.5 12'),
  ],
  'brannock-device': (p) => [
    path('M3 7L3 15C3 18 6 18 7 18L21 18L21 4L7 4C6 4 3 4 3 7Z'),
    path('M7 4L7 18'),
    path('M10 4L10 7'),
    path('M13 4L13 8'),
    path('M16 4L16 7'),
    rect(15.5, 11, 3.5, 9.5, R(1, p, 1.75)),
  ],
  'bunion-foot': () => [
    path(
      'M11.5 21.5C8.5 21.5 9 17.5 9 15C9 12.5 5.5 12 5.5 9.5C5.5 8 6.5 7.5 7.5 7L9.5 3.5C11 2 14 3.5 13 5.8L11.5 8.5C13.5 9.5 16 9 18 10C20 11.5 19 14 17 15.5C15.5 17 15.5 21.5 11.5 21.5Z',
    ),
    dot(16, 6),
    dot(18.5, 7),
    dot(20, 9),
    path('M4 6.5C3.3 8.5 3.3 10.5 4 12.5'),
  ],
  'spine-adjust-table': (p) => [
    rect(2.5, 6.5, 8, 3.5, R(1.5, p, 1.75)),
    rect(10.5, 6.5, 7, 3.5, R(1.5, p, 1.75)),
    rect(18, 5.5, 3.5, 3.5, R(1.5, p, 1.75)),
    path('M7 10L6 16.5M15 10L16 16.5'),
    path('M3 19L21 19'),
    rect(5, 16.5, 12, 2.5, R(1, p, 1.25)),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'footprint-arch': P(6, ['step'], press(ALL, [12.2, 21.37], 1)),
  'callus-file': P(3, ['scrub'], rattle(ALL, [12.44, 11.71], 0.8)),
  'nail-nipper': P(5, ['snip'], swing(0, [12, 12], 5), swing(1, [12, 12], -5)),
  'foot-scanner': P(6, ['scan'], lift(5, [12, 12], 1.5)),
  'brannock-device': P(6, ['slide'], lift(5, [17.25, 15.75], 1)),
  'bunion-foot': P(5, ['throb'], pop(4, [4, 9.5], 0.12)),
  'spine-adjust-table': P(6, ['press'], press([0, 1, 2], [12, 10], 1)),
}
