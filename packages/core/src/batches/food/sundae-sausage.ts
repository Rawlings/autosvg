// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, P, type PoseSpec, pop, swing } from '../../poses/dsl.ts'
import { dot, path, poly, R, type Recipe, rect, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'sundae-sausage': 'food',
  'kimchi-dumpling': 'food',
  'rice-cake-skewer': 'food',
  'corn-cheese-skillet': 'food',
  'hoedeopbap-bowl': 'food',
}

export const recipes: Record<string, Recipe> = {
  'sundae-sausage': (p) => [
    path('M3.5 6C2.5 14 7 20.5 15 20.5C18.5 20.5 18.5 14.5 15 14.5C10.5 14.5 8.5 11.5 9 6.5C9.5 3 4 2.5 3.5 6Z'),
    round(17, 7.5, 4.5, p),
    dot(15.5, 6),
    dot(18.5, 7),
    dot(16.5, 9.5),
  ],
  'kimchi-dumpling': () => [
    path('M3 16C3 10.5 7 6.5 12 6.5S21 10.5 21 16C21 17 20.2 17.8 19.2 17.8L4.8 17.8C3.8 17.8 3 17 3 16Z'),
    path('M5.76 9.05L8 11.8'),
    path('M10.47 6.63L11 9.8'),
    path('M14 6.8L13.2 9.8'),
    path('M8 13.5C11.5 13 15 13.5 16.5 15.5C13 16.5 9.5 16 8 13.5Z'),
    path('M8 13.5L7 12.5'),
  ],
  'rice-cake-skewer': (p) => [
    rect(9, 2.5, 6, 4.5, R(2.25, p, 2.25)),
    rect(9, 8, 6, 4.5, R(2.25, p, 2.25)),
    rect(9, 13.5, 6, 4.5, R(2.25, p, 2.25)),
    path('M12 18L12 21.5'),
  ],
  'corn-cheese-skillet': (p) => [
    path('M2.5 13.5L18 13.5C17.5 17.5 15 19.5 13 19.5L7.5 19.5C5.5 19.5 3 17.5 2.5 13.5Z'),
    path('M17.83 14.5L21.5 14.5'),
    round(6, 11, 1.5, p),
    round(10.5, 10, 1.5, p),
    round(14.5, 11, 1.5, p),
    path('M8 5.5L8 7'),
    path('M13 4.5L13 6.5'),
  ],
  'hoedeopbap-bowl': (p) => [
    path('M2.5 10.5L21.5 10.5C21.5 15.5 17.5 19.5 12 19.5S2.5 15.5 2.5 10.5Z'),
    rect(5.5, 6.5, 4, 4, R(1, p, 2)),
    poly(
      [
        [11.59, 4.05],
        [15.45, 5.09],
        [14.41, 8.95],
        [10.55, 7.91],
      ],
      [1, 1, 1, 1],
      p,
    ),
    path('M15.5 10.5C15.5 8 17.5 6.5 20 6.5C20 9 18 10.5 15.5 10.5Z'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'sundae-sausage': P(5, ['bounce'], pop([1, 2, 3, 4], [17, 7.5], 0.1)),
  'kimchi-dumpling': P(6, ['bounce'], pop(ALL, [12, 17.8], 0.1)),
  'rice-cake-skewer': P(4, ['rattle'], swing(ALL, [12, 21.5], 8)),
  'corn-cheese-skillet': P(7, ['boil'], pop([2, 3, 4], [10.25, 12.5], 0.15)),
  'hoedeopbap-bowl': P(4, ['toss'], pop([1, 2, 3], [12.75, 10.5], 0.1)),
}
