// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, stagger, swing } from '../../poses/dsl.ts'
import { path, pline, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'radar-dome': 'transport',
  'radio-beacon': 'transport',
  'body-scanner': 'transport',
  'check-in-kiosk': 'transport',
  'check-in-desk': 'transport',
  'flight-board': 'transport',
  dinghy: 'transport',
  'inflatable-boat': 'transport',
  catamaran: 'transport',
  trimaran: 'transport',
}

export const recipes: Record<string, Recipe> = {
  'radar-dome': (p) => [
    path('M6 15.5C3 10.5 6 3 12 3S21 10.5 18 15.5'),
    rect(3.5, 15.5, 17, 5.5, R(1, p, 2.75)),
    path('M4.96 9.5L19.04 9.5'),
    path('M8 15.5L8.5 9.5L12 3.5L15.5 9.5L16 15.5'),
  ],
  'radio-beacon': (p) => [
    pline(
      [
        [7, 20.5],
        [12, 9.5],
        [17, 20.5],
      ],
      [0, 0.5, 0],
      p,
    ),
    path('M8.85 16.5L15.15 16.5'),
    round(12, 7.5, 2, p),
    path('M7.5 11C5.5 9 5.5 6 7.5 4'),
    path('M16.5 4C18.5 6 18.5 9 16.5 11'),
  ],
  'body-scanner': (p) => [
    pline(
      [
        [4, 21],
        [4, 3],
        [20, 3],
        [20, 21],
      ],
      [0, 3, 3, 0],
      p,
    ),
    round(12, 7.5, 2, p),
    pline(
      [
        [7.5, 8],
        [9.5, 12],
        [14.5, 12],
        [16.5, 8],
      ],
      [0, 0.5, 0.5, 0],
      p,
    ),
    path('M10 12L10 21'),
    path('M14 12L14 21'),
  ],
  'check-in-kiosk': (p) => [
    rect(5.5, 2.5, 13, 10, R(2, p, 5)),
    path('M9 7.5L12 6L15 7.5M12 4.5L12 10M10.8 10L13.2 10'),
    path('M8 12.5L8 21L16 21L16 12.5'),
    path('M10.5 16.5L13.5 16.5'),
    path('M5.5 21L18.5 21'),
  ],
  'check-in-desk': (p) => [
    round(15.5, 4.5, 2, p),
    path('M12 12C12 9.5 13.5 8.2 15.5 8.2S19 9.5 19 12'),
    rect(10, 12, 11.5, 9, R(1, p, 4.5)),
    rect(2.5, 13, 5, 8, R(1.5, p, 2.5)),
    path('M3.8 13L3.8 10.5L6.2 10.5L6.2 13'),
  ],
  'flight-board': (p) => [
    rect(2.5, 4, 19, 16, R(2.5, p, 8)),
    path('M5.5 9L11.5 9M8.5 9L7 6.5M8.5 9L7 11.5'),
    path('M14 9L18.5 9'),
    path('M5.5 15L10 15'),
    path('M13 15L18.5 15'),
  ],
  dinghy: () => [
    path('M2.5 15.5L21.5 15.5L19 20L6 20Z'),
    path('M10 15.5L10 3'),
    path('M10 3L19 12.5L10 12.5Z'),
    path('M4.5 15.5L4.5 12'),
  ],
  'inflatable-boat': () => [
    path(
      'M5 8.5L15 8.5C18 8.5 19.5 7 21.5 4.5C22 9.5 19.5 14.5 14.5 14.5L5 14.5C3.3 14.5 2.5 13.1 2.5 11.5S3.3 8.5 5 8.5Z',
    ),
    path('M5.5 8.5C5.5 12 10.5 12 10.5 8.5C10.5 12 15.5 12 15.5 8.5'),
    path('M2.5 18.5C4.1 17.2 5.7 17.2 7.3 18.5S10.4 19.8 12 18.5S15.2 17.2 16.8 18.5S19.9 19.8 21.5 18.5'),
  ],
  catamaran: () => [
    path('M3 13.5L21 13.5C21 18 20 21 18 21S15 18.5 15 16.5L9 16.5C9 18.5 8 21 6 21S3 18 3 13.5Z'),
    path('M11 13.5L11 3'),
    path('M11 3C15 5 17.5 7.5 18 10.5L11 10.5Z'),
  ],
  trimaran: () => [
    path(
      'M2.5 13L21.5 13C21.5 16 20.7 17.5 19.5 17.5S17.5 16.5 17.5 15.5L15 15.5C15 18.5 13.8 21 12 21S9 18.5 9 15.5L6.5 15.5C6.5 16.5 5.7 17.5 4.5 17.5S2.5 16 2.5 13Z',
    ),
    path('M11 13L11 3'),
    path('M11 3C15 5 17.5 7.5 18 10.5L11 10.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'radar-dome': P(4, ['pulse'], pop(ALL, [12, 21], 0.06)),
  'radio-beacon': P(5, ['pulse'], pop([3, 4], [12, 7.5], 0.15)),
  'body-scanner': P(5, ['scan'], lift([1, 2, 3, 4], [12, 13.25], 0.8)),
  'check-in-kiosk': P(5, ['press'], press(1, [12, 7.25], 0.8)),
  'check-in-desk': P(5, ['greet'], lift([0, 1], [15.5, 12], 1)),
  'flight-board': P(5, ['flip'], ...stagger([2, 3, 4], { x: 0, y: -0.8 })),
  dinghy: P(4, ['bob'], swing(ALL, [12, 20], 5)),
  'inflatable-boat': P(3, ['bob'], lift([0, 1], [12.03, 9.5], 1)),
  catamaran: P(3, ['bob'], swing(ALL, [12, 21], 4)),
  trimaran: P(3, ['bob'], swing(ALL, [12, 21], 4)),
}
