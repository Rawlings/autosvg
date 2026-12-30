// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, press, rattle, swing } from '../../poses/dsl.ts'
import { path, pline, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'amber-vial': 'medical',
  'child-proof-cap': 'medical',
  'drive-through-window': 'medical',
  'rod-of-asclepius': 'medical',
  'bowl-of-hygieia': 'medical',
  'pharmacy-cross': 'medical',
  'leaflet-insert': 'medical',
  'vaccine-cooler': 'medical',
  'pill-press': 'medical',
  'tablet-blister-strip': 'medical',
}

export const recipes: Record<string, Recipe> = {
  'amber-vial': (p) => [
    rect(5.5, 2.5, 13, 4.5, R(1, p, 2.25)),
    path('M7 7L7 19C7 20.5 8 21.5 9.5 21.5L14.5 21.5C16 21.5 17 20.5 17 19L17 7'),
    poly(
      [
        [8.58, 16.95],
        [12.92, 14.45],
        [14.42, 17.05],
        [10.08, 19.55],
      ],
      [1.4, 1.4, 1.4, 1.4],
      p,
    ),
    round(14.5, 12, 1.5, p),
    round(10, 11, 1.5, p),
  ],
  'child-proof-cap': (p) => [
    rect(4, 11.5, 16, 9.5, R(2, p, 4.75)),
    path('M8 14.5L8 18M12 14.5L12 18M16 14.5L16 18'),
    path('M5.5 8C7 1.5 17 1.5 18.5 8'),
    path('M15.2 7L18.5 8L19.5 4.7'),
  ],
  'drive-through-window': (p) => [
    rect(12.5, 2.5, 9, 8, R(1, p, 4)),
    path('M17 2.5L17 10.5'),
    poly(
      [
        [2.5, 15.5],
        [5, 15],
        [7, 12.5],
        [12, 12.5],
        [14.5, 15.5],
        [18.5, 16],
        [18.5, 19],
        [2.5, 19],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    round(6, 19.5, 2, p),
    round(15, 19.5, 2, p),
  ],
  'rod-of-asclepius': (p) => [
    round(14.5, 3.5, 1, p),
    path('M14.5 4.5L14.5 21.5'),
    path('M10.5 7.5C13.5 6 18.5 7 18.5 9.8S10.5 12.3 10.5 15S17.5 17.2 17.5 19.5C17.5 20.5 16.7 21.3 14.5 21.5'),
    path('M10.5 7.5C8.5 9 6 8.5 6 7S8.5 5 10.5 7.5Z'),
  ],
  'bowl-of-hygieia': (p) => [
    path('M4.5 10.5L19.5 10.5C19.5 14.5 16.1 17 12 17S4.5 14.5 4.5 10.5Z'),
    path('M12 17L12 21.5'),
    path('M7.5 21.5L16.5 21.5'),
    path('M15.5 10.5C18.5 7.5 17.5 3 14 3S11 7.5 8.5 6.5'),
    round(7.5, 6.5, 1, p),
  ],
  'pharmacy-cross': (p) => [
    poly(
      [
        [8.5, 2.5],
        [15.5, 2.5],
        [15.5, 8.5],
        [21.5, 8.5],
        [21.5, 15.5],
        [15.5, 15.5],
        [15.5, 21.5],
        [8.5, 21.5],
        [8.5, 15.5],
        [2.5, 15.5],
        [2.5, 8.5],
        [8.5, 8.5],
      ],
      [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M12 8.5L12 15.5'),
    path('M8.5 12L15.5 12'),
  ],
  'leaflet-insert': (p) => [
    path('M4 11.5L20 11.5L20 19.5C20 20.6 19.1 21.5 18 21.5L6 21.5C4.9 21.5 4 20.6 4 19.5Z'),
    pline(
      [
        [7, 11.5],
        [7, 2.5],
        [17, 2.5],
        [17, 11.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    path('M9.5 5.5L14.5 5.5M9.5 8.5L14.5 8.5'),
    path('M12 14L12 18.5M9.8 16.2L14.2 16.2'),
  ],
  'vaccine-cooler': (p) => [
    rect(3, 8.5, 18, 13, R(2.5, p, 6.5)),
    path('M3 12L21 12'),
    path('M8 8.5L8 5.5C8 4.3 8.8 3.5 10 3.5L14 3.5C15.2 3.5 16 4.3 16 5.5L16 8.5'),
    path('M12 13.5L12 20M9.2 15.2L14.8 18.4M14.8 15.2L9.2 18.4'),
  ],
  'pill-press': (p) => [
    path('M6 3L18 3'),
    path('M12 3L12 6'),
    rect(8.5, 6, 7, 5, R(1, p, 2.5)),
    poly(
      [
        [3.5, 13.5],
        [7.5, 13.5],
        [7.5, 18],
        [16.5, 18],
        [16.5, 13.5],
        [20.5, 13.5],
        [20.5, 21.5],
        [3.5, 21.5],
      ],
      [1, 1, 1, 1, 1, 1, 1, 1],
      p,
    ),
    rect(10, 15, 4.5, 3, R(1.4, p, 1.5)),
  ],
  'tablet-blister-strip': (p) => [
    rect(4.5, 2.5, 15, 19, R(3, p, 7.5)),
    path(
      'M7 7C7 5.9 7.9 5 9 5S11 5.9 11 7S10.1 9 9 9S7 8.1 7 7ZM7 12C7 10.9 7.9 10 9 10S11 10.9 11 12S10.1 14 9 14S7 13.1 7 12ZM7 17C7 15.9 7.9 15 9 15S11 15.9 11 17S10.1 19 9 19S7 18.1 7 17Z',
    ),
    path(
      'M13 7C13 5.9 13.9 5 15 5S17 5.9 17 7S16.1 9 15 9S13 8.1 13 7ZM13 12C13 10.9 13.9 10 15 10S17 10.9 17 12S16.1 14 15 14S13 13.1 13 12ZM13 17C13 15.9 13.9 15 15 15S17 15.9 17 17S16.1 19 15 19S13 18.1 13 17Z',
    ),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'amber-vial': P(5, ['rattle'], rattle(ALL, [12, 21.5], 0.8)),
  'child-proof-cap': P(4, ['swing'], swing([2, 3], [12, 8.5], 14)),
  'drive-through-window': P(5, ['rattle'], rattle([2, 3, 4], [10.5, 21.5], 0.8)),
  'rod-of-asclepius': P(4, ['swing'], swing([2, 3], [12.25, 13.63], 6)),
  'bowl-of-hygieia': P(5, ['swing'], swing([3, 4], [15.5, 10.5], 8)),
  'pharmacy-cross': P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
  'leaflet-insert': P(4, ['lift'], lift([1, 2], [12, 11.5], 1)),
  'vaccine-cooler': P(4, ['lift'], lift(ALL, [12, 21.5], 1)),
  'pill-press': P(5, ['press'], press([1, 2], [12, 7], 1.2)),
  'tablet-blister-strip': P(3, ['pop'], pop(ALL, [12, 12], 0.1)),
}
