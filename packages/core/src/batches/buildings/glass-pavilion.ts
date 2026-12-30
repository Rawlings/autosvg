// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'glass-pavilion': 'buildings',
  'geodesic-dome': 'buildings',
  observatory: 'buildings',
  planetarium: 'buildings',
  'opera-house': 'buildings',
  'concert-hall': 'buildings',
  pavilion: 'buildings',
  bandstand: 'buildings',
  colonnade: 'buildings',
  portico: 'buildings',
}

export const recipes: Record<string, Recipe> = {
  'glass-pavilion': (p) => [
    rect(2.5, 6, 19, 3, R(1, p, 1.5)),
    path('M4.5 9L4.5 18.5M19.5 9L19.5 18.5'),
    path('M9.5 9L9.5 18.5M14.5 9L14.5 18.5'),
    path('M2.5 18.5L21.5 18.5'),
    path('M6 14.5L8 11.5'),
  ],
  'geodesic-dome': () => [
    path('M3 19.5C3 12 7 5 12 5s9 7 9 14.5z'),
    path('M3 19.5L7.5 12L12 19.5L16.5 12L21 19.5'),
    path('M7.5 12L12 5L16.5 12'),
    path('M4.4 12L19.6 12'),
  ],
  observatory: () => [
    path('M5 12.5C5 7 8 4 12 4s7 3 7 8.5z'),
    path('M5 12.5V21h14v-8.5'),
    path('M11 12.5L11 9L14.94 4.63'),
    path('M10 21v-4h4v4'),
  ],
  planetarium: (p) => [
    path('M3 19C3 13 7 8.5 12 8.5s9 4.5 9 10.5z'),
    path('M2.5 21.5L21.5 21.5'),
    round(12, 14.5, 2, p),
    path('M8 16.5L16 12.5'),
    path('M5 4v3M3.5 5.5h3'),
    path('M18 3v3M16.5 4.5h3'),
  ],
  'opera-house': () => [
    path('M3.5 15.5C4 10.5 7 6.5 11 5C11.5 9 11 13 9.5 15.5'),
    path('M9.5 15.5C10.5 9.5 14 5.5 18.5 4C19 8.5 18 12.5 16 15.5'),
    path('M16 15.5C17 12.5 18.5 10.5 21 9.5C21.5 11.5 21 13.5 20 15.5'),
    path('M3.5 15.5L21.5 15.5'),
    path('M3 19C4.5 17.7 6 17.7 7.5 19S10.5 20.3 12 19S15 17.7 16.5 19S19.5 20.3 21 19'),
  ],
  'concert-hall': (p) => [
    path('M3 20.5L3 11.5C3 6.5 7 4 12 4S21 6.5 21 11.5L21 20.5'),
    path('M3 20.5L21 20.5'),
    round(10, 16, 2, p),
    path('M12 16L12 9.5L15.5 11.5'),
  ],
  pavilion: (p) => [
    path('M3 10C8 9 11 7 12 4.5C13 7 16 9 21 10Z'),
    path('M12 4.5L12 2.5'),
    path('M5.5 10v9M18.5 10v9M10 10v9M14 10v9'),
    rect(3, 19, 18, 2.5, R(0.5, p, 1.25)),
  ],
  bandstand: () => [
    path('M4 10.5C4 7 8 5.5 12 5.5S20 7 20 10.5Z'),
    path('M12 5.5L12 3.5'),
    path('M5.5 10.5L5.5 20.5M12 10.5L12 20.5M18.5 10.5L18.5 20.5'),
    path('M5.5 16L18.5 16'),
    path('M3 20.5L21 20.5'),
  ],
  colonnade: (p) => [
    rect(2.5, 4, 19, 3.5, R(0.5, p, 1.75)),
    path('M5 7.5v10M9.67 7.5v10M14.33 7.5v10M19 7.5v10'),
    rect(2.5, 17.5, 19, 3, R(0.5, p, 1.5)),
  ],
  portico: (p) => [
    poly(
      [
        [3.5, 9],
        [12, 3],
        [20.5, 9],
      ],
      [0.5, 0.5, 0.5],
      p,
    ),
    path('M6 9v10M18 9v10'),
    path('M9.5 19v-5c0-3.3 5-3.3 5 0v5'),
    path('M4 19L20 19'),
    path('M2.5 21.5L21.5 21.5'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'glass-pavilion': P(5, ['glint'], lift(4, [7, 13], 1)),
  'geodesic-dome': P(4, ['settle'], press(ALL, [12, 19.5], 1)),
  observatory: P(4, ['scan'], swing(2, [11, 12.5], 8)),
  planetarium: P(6, ['twinkle'], pop(4, [5, 5.5], 0.3), pop(5, [18, 4.5], 0.3)),
  'opera-house': P(5, ['sail'], lift([0, 1, 2], [12.35, 15.5], 0.8)),
  'concert-hall': P(4, ['play'], lift([2, 3], [11.75, 13.75], 1)),
  pavilion: P(4, ['breeze'], lift([0, 1], [12, 10], 0.9)),
  bandstand: P(5, ['play'], pop(1, [12, 5.5], 0.2)),
  colonnade: P(3, ['stand'], press(0, [12, 4], 1)),
  portico: P(5, ['welcome'], pop(2, [12, 19], 0.12)),
}
