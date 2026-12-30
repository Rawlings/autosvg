// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, lift, P, type PoseSpec, pop, rattle, stagger, swing } from '../../poses/dsl.ts'
import { path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'police-badge': 'people',
  'police-cap': 'people',
  handcuffs: 'people',
  baton: 'people',
  fingerprint: 'people',
  'mugshot-board': 'people',
  'evidence-bag': 'people',
  'jail-bars': 'people',
}

export const recipes: Record<string, Recipe> = {
  'police-badge': () => [
    path(
      'M12 3C14 4.6 16.5 5 19 4.5C18.5 6 18.5 7 19.5 8.5C19 15.5 16.5 19 12 21C7.5 19 5 15.5 4.5 8.5C5.5 7 5.5 6 5 4.5C7.5 5 10 4.6 12 3Z',
    ),
    path('M12 7.5L13.2 10.2L16 10.5L14 12.5L14.6 15.4L12 13.9L9.4 15.4L10 12.5L8 10.5L10.8 10.2Z'),
  ],
  'police-cap': (p) => [
    path('M6 14C4 11 3 9 3.5 7.5C6 5.5 9 4.5 12 4.5S18 5.5 20.5 7.5C21 9 20 11 18 14'),
    path('M6 14L18 14'),
    path('M6 14L6 16.5C9.5 20.5 14.5 20.5 18 16.5L18 14'),
    round(12, 9.5, 2, p),
  ],
  handcuffs: (p) => [
    round(7, 16, 4, p),
    round(17, 16, 4, p),
    poly(
      [
        [2.23, 10.5],
        [5.85, 8.81],
        [7.12, 11.53],
        [3.5, 13.22],
      ],
      [1, 1, 1, 1],
      p,
    ),
    poly(
      [
        [18.15, 8.81],
        [21.77, 10.5],
        [20.5, 13.22],
        [16.88, 11.53],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path(
      'M4.48 10.6C4.48 7.5 5.5 5.5 8 5.5M19.52 10.6C19.52 7.5 18.5 5.5 16 5.5M8 5.5C8 2.5 12.8 2.5 12.8 5.5S8 8.5 8 5.5ZM11.2 5.5C11.2 2.5 16 2.5 16 5.5S11.2 8.5 11.2 5.5Z',
    ),
  ],
  baton: (p) => [
    poly(
      [
        [17.66, 3.51],
        [20.13, 5.99],
        [6.34, 19.78],
        [3.87, 17.3],
      ],
      [1.8, 1.8, 1.8, 1.8],
      p,
    ),
    poly(
      [
        [11.65, 15.18],
        [15.54, 19.07],
        [13.41, 21.19],
        [9.53, 17.3],
      ],
      [1.5, 1.5, 1.5, 1.5],
      p,
    ),
    path('M6.7 14.47L9.17 16.95'),
  ],
  fingerprint: () => [
    path('M5 9C6.5 5.5 9 4 12 4s5.5 1.5 7 5'),
    path('M5.5 18C5 16 5 14.5 5 13a7 6 0 0 1 14 0c0 2 0 3 .5 4'),
    path('M8.5 20C8 17 8.5 15 8.5 13a3.5 3 0 0 1 7 0c0 3 0 5 1 7'),
    path('M12 13c0 3 0 5.5.5 8'),
  ],
  'mugshot-board': (p) => [
    round(12, 6, 3, p),
    path('M6.5 13C7 10.5 9 9 12 9S17 10.5 17.5 13'),
    rect(4, 13, 16, 8, R(1.5, p, 4)),
    path('M8 17L16 17'),
  ],
  'evidence-bag': (p) => [
    rect(4.5, 2.5, 15, 19, R(2, p, 7.5)),
    path('M4.5 7.5L7 5.5L9.5 7.5L12 5.5L14.5 7.5L17 5.5L19.5 7.5'),
    path('M8.5 15L8.5 13C8.5 8.7 15.5 8.7 15.5 13L15.5 15M11.2 15L11.2 13C11.2 12 12.8 12 12.8 13L12.8 13.8'),
    rect(8, 17.5, 8, 2, R(0.5, p, 1)),
  ],
  'jail-bars': () => [
    path('M3 4L21 4'),
    path('M3 20L21 20'),
    path('M6 4L6 20'),
    path('M10 4L10 20'),
    path('M14 4L14 20'),
    path('M18 4L18 20'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'police-badge': P(2, ['shine'], pop(1, [12, 11.45], 0.15)),
  'police-cap': P(4, ['nod'], lift(ALL, [12, 19.5], 1)),
  handcuffs: P(5, ['jingle'], swing([0, 2], [5, 10], 8)),
  baton: P(3, ['strike'], swing(ALL, [12, 12.4], 14)),
  fingerprint: P(4, ['scan'], ...stagger([0, 1, 2], { x: 0, y: 1 })),
  'mugshot-board': P(4, ['hold'], lift(ALL, [12, 21], 1)),
  'evidence-bag': P(4, ['drop'], lift(ALL, [12, 21.5], 1)),
  'jail-bars': P(6, ['rattle'], rattle(ALL, [12, 12], 0.8)),
}
