// Written from compact specs (tools/src/lib/spec.ts). Plain TypeScript: edit it by hand if you need to.
import { ALL, flicker, lift, P, type PoseSpec, press, swing } from '../../poses/dsl.ts'
import { path, pline, poly, type Recipe, round } from '../../recipe-kit.ts'

export const categories: Record<string, string> = {
  'zip-line': 'sport',
  'suspension-bridge': 'sport',
  'bungee-cord': 'sport',
  skydiver: 'sport',
  wingsuit: 'sport',
  'hang-glider': 'sport',
  paramotor: 'sport',
  'caving-helmet': 'sport',
  'rappel-figure': 'sport',
}

export const recipes: Record<string, Recipe> = {
  'zip-line': (p) => [
    path('M2.5 3.5L21.5 8'),
    round(12, 5.5, 1.5, p),
    path('M8.5 15C8.5 11 10 9 12 7.2C14 9 15.5 11 15.5 15'),
    round(12, 12, 2, p),
    path('M12 14L12 17.5'),
    path('M9.5 21.5L12 17.5L15 20.5'),
  ],
  'suspension-bridge': () => [
    path('M6.5 4L6.5 20'),
    path('M17.5 4L17.5 20'),
    path('M2.5 16L21.5 16'),
    path('M2.5 13C4.5 13 5.5 9 6.5 4C7.5 11 9.5 13 12 13S16.5 11 17.5 4C18.5 9 19.5 13 21.5 13'),
    path('M12 13L12 16'),
  ],
  'bungee-cord': (p) => [
    poly(
      [
        [14.47, 7.4],
        [16.6, 9.53],
        [9.53, 16.6],
        [7.4, 14.47],
      ],
      [0.5, 0.5, 0.5, 0.5],
      p,
    ),
    path('M15.54 8.46L16.95 7.05C19.07 4.93 22.25 8.11 20.13 10.23L19.07 11.29'),
    path('M8.46 15.54L7.05 16.95C4.93 19.07 1.75 15.89 3.87 13.77L4.93 12.71'),
    path('M12 9.88L14.12 12'),
    path('M9.88 12L12 14.12'),
  ],
  skydiver: (p) => [
    round(12, 5.5, 2.5, p),
    path('M3 6.5C4 11 7 11.5 12 11.5S20 11 21 6.5'),
    path('M12 11.5L12 15L7.5 18L7.5 21.5'),
    path('M12 15L16.5 18L16.5 21.5'),
  ],
  wingsuit: (p) => [
    round(12, 4.5, 2, p),
    path('M10.5 8L13.5 8L21.5 13.5L17 14.5L18 21C15.5 20.5 13.5 19 12 17C10.5 19 8.5 20.5 6 21L7 14.5L2.5 13.5Z'),
    path('M12 10L12 15'),
  ],
  'hang-glider': (p) => [
    path('M2.5 9.5L12 3L21.5 9.5C18 8.7 15 8.7 12 9.5C9 8.7 6 8.7 2.5 9.5Z'),
    pline(
      [
        [12, 9.5],
        [7, 17],
        [17, 17],
        [12, 9.5],
      ],
      [0, 1, 1, 0],
      p,
    ),
    round(12, 20, 1.5, p),
  ],
  paramotor: (p) => [
    path('M2.5 8C4 4.5 7.5 2.5 12 2.5S20 4.5 21.5 8C18.5 6.5 15.5 6 12 6S5.5 6.5 2.5 8Z'),
    pline(
      [
        [2.5, 8],
        [12, 16.5],
        [21.5, 8],
      ],
      [0, 1, 0],
      p,
    ),
    round(12, 17.5, 4, p),
    path('M12 17.5C10 14.5 14 14.5 12 17.5S14 20.5 12 17.5Z'),
  ],
  'caving-helmet': (p) => [
    path('M5 17.5L5 15.5C5 9.5 8.5 6 13 6S21 9.5 21 15.5L21 17.5Z'),
    path('M3 17.5L21 17.5'),
    round(9, 13, 2.5, p),
    path('M3 11L4.5 11.5'),
    path('M4.5 6L6 7.5'),
  ],
  'rappel-figure': (p) => [
    path('M3.5 2.5L3.5 21.5'),
    path('M3.5 4L11 10C12.5 13 13 17.5 12 21.5'),
    round(17.5, 6.5, 2, p),
    path('M15.5 9.8L16.5 15'),
    path('M16.5 15L10 14.5L3.5 18'),
    path('M15.5 9.8L11 10'),
  ],
}

export const poses: Record<string, PoseSpec> = {
  'zip-line': P(6, ['lift'], lift(ALL, [12, 12.5], 1)),
  'suspension-bridge': P(5, ['press'], press([3, 4], [12, 16], 0.8)),
  'bungee-cord': P(5, ['swing'], swing(ALL, [12, 12], 8)),
  skydiver: P(4, ['lift'], lift(ALL, [12, 12.25], 1.2)),
  wingsuit: P(3, ['lift'], lift(ALL, [12, 11.75], 1)),
  'hang-glider': P(3, ['swing'], swing(ALL, [12, 3], 6)),
  paramotor: P(4, ['swing'], swing(ALL, [12, 2.5], 6)),
  'caving-helmet': P(5, ['flicker'], flicker([3, 4], [9, 13])),
  'rappel-figure': P(6, ['lift'], lift([2, 3, 4, 5], [11.5, 11.25], 1.2)),
}
