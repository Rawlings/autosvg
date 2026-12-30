// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, pop, rattle } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'rail-tunnel': 'transport',
  'metro-entrance': 'transport',
  'subway-map': 'transport',
  'train-seat': 'transport',
  biplane: 'transport',
  'seaplane-float': 'transport',
  'private-jet': 'transport',
  'propeller-plane': 'transport',
  'stealth-bomber': 'transport',
  tiltrotor: 'transport',
}

export const recipes: Record<string, Recipe> = {
  'rail-tunnel': () => [
    path('M2.5 19V15C2.5 8 6.5 3.5 12 3.5S21.5 8 21.5 15V19z'),
    path('M7 19V13C7 10 9 8 12 8S17 10 17 13V19'),
    path('M10 19L8 21.5'),
    path('M14 19L16 21.5'),
  ],
  'metro-entrance': (p) => [
    rect(2.5, 2.5, 9, 8, R(2, p, 4)),
    path('M5 8.5V5L7 7L9 5V8.5'),
    path('M7 10.5L7 21'),
    path('M11 13.5L14 13.5L14 16L17 16L17 18.5L20 18.5L20 21'),
    path('M2.5 21L21.5 21'),
  ],
  'subway-map': (p) => [
    rect(3, 3, 18, 18, R(2.5, p, 9)),
    path('M3 8H7.5L11 11.5M14.5 15L15.5 16H21'),
    path('M8 21L8 17L10.76 14.12M14.23 10.82L16 9L16 3'),
    round(13, 13, 2.5, p),
  ],
  'train-seat': () => [
    path('M5 5C4.7 3 8 2 8.8 4L11 13H18C19.5 13 20 14 20 15.5V16.5H9.5C8.3 16.5 7.6 16 7.4 15z'),
    path('M14 16.5L14 21.5'),
    path('M10 21.5L18 21.5'),
    path('M10.19 9.5L17 9.5'),
  ],
  biplane: (p) => [
    path('M4.5 10L13 10L21.5 11.5L21.5 13L13 15L6 15C5 15 4.5 14.5 4.5 13.5Z'),
    path('M5 4.5L14 4.5'),
    path('M7 4.5L7 10'),
    path('M12 4.5L12 10'),
    poly(
      [
        [17.5, 10.8],
        [19.5, 6],
        [21.5, 6],
        [21.5, 11.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M2.5 8L2.5 17'),
    round(9, 18, 2, p),
  ],
  'seaplane-float': () => [
    path('M3 5C3 3.5 4.5 3 7 3C10 3 17 3.8 21 4.5V7.5C17 8.2 10 9 7 9C4.5 9 3 8.5 3 7z'),
    path('M7.5 9L6.5 14.5'),
    path('M13 8.5L14.5 14.5'),
    path('M2.5 14.5H21.5C20.5 16.8 19 17.5 17 17.5H6C4 17.5 2.5 16 2.5 14.5z'),
    path('M2.5 20.8q2.4-1.6 4.75 0t4.75 0t4.75 0t4.75 0'),
  ],
  'private-jet': (p) => [
    path(
      'M2.5 12.5C2.5 11 4 10.5 6 10.5L18 10.5C20 10.5 21.5 11.5 21.5 12.5S20 14.5 18 14.5L6 14.5C4 14.5 2.5 14 2.5 12.5Z',
    ),
    poly(
      [
        [9, 14.5],
        [15, 14.5],
        [9, 20],
        [6.5, 20],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    poly(
      [
        [3, 10.5],
        [2.5, 4],
        [5, 4],
        [9, 10.5],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    rect(7.5, 7.5, 5, 3, R(1.5, p, 1.5)),
    dot(15, 12.5),
    dot(18, 12.5),
  ],
  'propeller-plane': () => [
    path('M12 6C13.5 6 14.2 8 14 11L13 20H11L10 11C9.8 8 10.5 6 12 6z'),
    path('M2.5 10.5L10 10.5'),
    path('M14 10.5L21.5 10.5'),
    path('M7.5 3L16.5 3'),
    path('M12 3L12 6'),
    path('M7.5 20L16.5 20'),
  ],
  'stealth-bomber': (p) => [
    poly(
      [
        [12, 5],
        [21.5, 15],
        [18.5, 17.5],
        [15.5, 15],
        [12, 18],
        [8.5, 15],
        [5.5, 17.5],
        [2.5, 15],
      ],
      [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M10.5 11C10.5 9 13.5 9 13.5 11'),
  ],
  tiltrotor: (p) => [
    path(
      'M12 4.5C13.3 4.5 14 6.5 14 8.5L14 14.5C14 16.5 13.5 19.5 13 19.5L11 19.5C10.5 19.5 10 16.5 10 14.5L10 8.5C10 6.5 10.7 4.5 12 4.5Z',
    ),
    path('M5.5 10L10 10'),
    path('M14 10L18.5 10'),
    rect(3, 7, 2.5, 7, R(1.25, p, 1.25)),
    rect(18.5, 7, 2.5, 7, R(1.25, p, 1.25)),
    path('M2.5 4.5L6 4.5'),
    path('M18 4.5L21.5 4.5'),
    path('M8 18.5L16 18.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'rail-tunnel': P(4, ['pop'], pop(ALL, [12, 21.5], 0.06)),
  'metro-entrance': P(5, ['lift'], lift([0, 1], [7, 10.5], 1)),
  'subway-map': P(4, ['flicker'], flicker(3, [13, 13])),
  'train-seat': P(4, ['rattle'], rattle(ALL, [12.49, 21.5], 0.8)),
  biplane: P(7, ['flicker'], flicker(5, [2.5, 12.5])),
  'seaplane-float': P(5, ['lift'], lift([0, 1, 2, 3], [12, 17.5], 1)),
  'private-jet': P(6, ['lift'], lift(ALL, [12, 12], 0.9)),
  'propeller-plane': P(6, ['flicker'], flicker(3, [12, 3])),
  'stealth-bomber': P(2, ['lift'], lift(ALL, [12, 11.54], 1)),
  tiltrotor: P(8, ['flicker'], flicker(5, [4.25, 4.5]), flicker(6, [19.75, 4.5])),
}
